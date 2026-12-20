import type { Person } from "../people";

export const person: Person = {
  slug: "john-preskill",
  name: "John Preskill",
  born: "1953",
  birthplace: "Highland Park, Illinois, USA",
  nationality:
    "Not stated in the sources checked (his Caltech CV gives his birthplace as Highland Park, Illinois, USA, but no page we opened states his citizenship)",
  field: "Theoretical physics: quantum information, quantum error correction and fault tolerance, earlier particle physics and cosmology",
  affiliations: [
    "California Institute of Technology (faculty since 1983; Professor of Theoretical Physics since 1990; Richard P. Feynman Professor since 2010; John D. MacArthur Professor 2002–2009)",
    "Institute for Quantum Information and Matter (IQIM), Caltech (Director since 2014)",
    "Institute for Quantum Information, Caltech (founder in 2000; Director 2000–2014)",
    "Center for the Physics of Information, Caltech (Director 2003–2011)",
    "AWS Center for Quantum Computing (Amazon Scholar, 2020–2026, per his CV)",
    "Oratomic, Inc. (Senior Scientist from 2026, per his CV)",
    "Harvard University (Junior Fellow 1980–81, Assistant Professor 1981–82, Associate Professor 1982–83)",
  ],
  era: "modern",
  shortBio:
    "Caltech theoretical physicist who helped prove the threshold theorem, co-invented GKP codes, named quantum supremacy and NISQ, and has directed IQIM since 2014.",
  whyTheyMatter:
    "John Preskill works on the question that decides whether large quantum computers can exist at all: can a machine built from noisy parts compute reliably for as long as we like? His work with Daniel Gottesman and others on the accuracy threshold theorem says yes, provided the noise per operation is below a fixed value, and his 2005 paper with Panos Aliferis and Gottesman put a rigorous number on that value. With Gottesman and Alexei Kitaev he showed how to store a qubit in an oscillator. He also gave the field two of its most used labels, quantum supremacy in 2012 and NISQ in 2018, and his free Caltech lecture notes, online since 1997, have taught the subject to many students.",
  life: [
    { year: "1953", event: "Born on 19 January in Highland Park, Illinois, USA, according to his CV." },
    { year: "1971", event: "Graduates as valedictorian of Highland Park High School." },
    { year: "1975", event: "Receives an A.B. in physics, summa cum laude, from Princeton University, and starts a National Science Foundation Graduate Fellowship (1975–78)." },
    { year: "1980", event: "Completes a PhD in physics at Harvard University under Steven Weinberg; stays at Harvard as a Junior Fellow of the Society of Fellows (1980–81), Assistant Professor (1981–82) and Associate Professor (1982–83)." },
    { year: "1983", event: "Joins Caltech as Associate Professor of Theoretical Physics; he is promoted to Professor in 1990." },
    { year: "1997", event: "On 6 February in Pasadena, makes a wager with Stephen Hawking and Kip Thorne on whether information swallowed by a black hole can be recovered. The first chapter of his Caltech quantum computation notes is dated Fall 1997." },
    { year: "2000", event: "Founds Caltech’s Institute for Quantum Information and directs it until 2014. On 8 August, with Daniel Gottesman and Alexei Kitaev, posts “Encoding a qubit in an oscillator”." },
    { year: "2002", event: "Named John D. MacArthur Professor (2002–2009); holds the Lorentz Chair at the University of Leiden the same year." },
    { year: "2004", event: "On 21 July, at the GR17 meeting in Dublin, Hawking concedes the information bet and gives him a baseball encyclopedia." },
    { year: "2005", event: "Posts the threshold paper with Panos Aliferis and Gottesman (April) and “Topological entanglement entropy” with Kitaev (October)." },
    { year: "2007", event: "With Patrick Hayden, posts “Black holes as mirrors”, on how fast information can leave an evaporating black hole." },
    { year: "2010", event: "Becomes Richard P. Feynman Professor of Theoretical Physics at Caltech." },
    { year: "2012", event: "Posts “Quantum computing and the entanglement frontier”, which names the goal of quantum supremacy." },
    { year: "2014", event: "Elected to the U.S. National Academy of Sciences and becomes Director of the Institute for Quantum Information and Matter." },
    { year: "2018", event: "Posts “Quantum Computing in the NISQ era and beyond”, published in the journal Quantum later that year." },
    { year: "2024", event: "Receives the John Stewart Bell Prize for Research on Fundamental Issues in Quantum Mechanics." },
  ],
  story: [
    {
      heading: "From Highland Park to Princeton and Harvard",
      paras: [
        "Preskill’s CV records that he was born on 19 January 1953 in Highland Park, Illinois, and that he was valedictorian of Highland Park High School in 1971. The same CV lists undergraduate prizes at Princeton University: the Pyka Memorial Prize in 1972, the Kusaka Memorial Prize in both 1974 and 1975, and the Milbank Memorial Scholarship Prize and Wood Legacy Prize in 1974. He graduated in 1975 with an A.B. in physics, summa cum laude.",
        "He went to Harvard for graduate school on a National Science Foundation Graduate Fellowship (1975–78) and finished his PhD in physics in 1980. His Caltech biography names his adviser as Steven Weinberg. Harvard then kept him: he was a Junior Fellow of the Harvard Society of Fellows in 1980–81, an Assistant Professor in 1981–82 and an Associate Professor in 1982–83. In 1983 he moved to Caltech as Associate Professor of Theoretical Physics, and he became a full Professor in 1990. Early-career awards on his CV include an Alfred P. Sloan Foundation Fellowship (1982–86) and an NSF Presidential Young Investigator award (1984–89).",
        "None of this early training was in quantum computing, which did not yet exist as a field. Preskill was trained as a particle theorist, the branch of physics that studies the fundamental forces and particles and how they behaved in the hot early universe. That background matters for the later story, because quantum error correction and fault tolerance draw on ideas particle theorists use every day: symmetry, phase transitions and the statistical mechanics of many interacting parts.",
      ],
    },
    {
      heading: "Monopoles, axions and black hole hair",
      paras: [
        "Before quantum information, Preskill’s best-known results were in cosmology and particle physics. His Caltech biography picks out three. First, he pointed out that superheavy magnetic monopoles should have been produced in the early universe. A magnetic monopole is a hypothetical particle carrying a single magnetic pole, north without south. Grand unified theories, which try to merge the strong, weak and electromagnetic forces, predict such particles with enormous masses. If the early universe had made as many as a simple estimate suggests, they would be everywhere today, and they are not. The biography says this observation contributed to the development of the inflationary universe proposal, in which a burst of very fast expansion dilutes such relics to almost nothing.",
        "Second, with Mark Wise and Frank Wilczek, he proposed that axions might make up the universe’s cold dark matter. Axions are light hypothetical particles introduced to solve a puzzle in the theory of the strong force; the suggestion turned a particle physics fix into a cosmological candidate.",
        "Third, with Sidney Coleman and Wilczek, he developed the theory of quantum hair on black holes: labels beyond mass, charge and spin that are invisible classically but detectable in principle through quantum effects.",
      ],
    },
    {
      heading: "Building quantum information at Caltech",
      paras: [
        "In 2000 Preskill founded Caltech’s Institute for Quantum Information (IQI), and his CV gives his directorship as 2000–2014. From 2003 to 2011 he also directed the Center for the Physics of Information. In 2011 the IQI became part of the Institute for Quantum Information and Matter (IQIM), which his biography describes as a National Science Foundation Physics Frontiers Center, and he has been IQIM’s director since 2014. He was John D. MacArthur Professor from 2002 to 2009, and since 2010 he has held the Richard P. Feynman Professorship of Theoretical Physics.",
        "The name of the merged institute says something about the research direction. Quantum information science began as a study of abstract qubits and gates. IQIM ties it to quantum matter: materials and many-body systems in which entanglement shapes the physics.",
        "His biography states that he has mentored more than 60 PhD students and more than 60 postdoctoral scholars at Caltech. Many of the papers discussed on this page were written with them or with long-term collaborators: Daniel Gottesman, Alexei Kitaev, Panos Aliferis, Patrick Hayden, Hsin-Yuan Huang and Richard Kueng, among others. The biography also credits work with Fernando Pastawski, Beni Yoshida and Daniel Harlow on error-correcting codes that capture features of quantum spacetime, an example of ideas from quantum computing carried back into gravity research.",
        "Outside Caltech, his CV lists service on the U.S. National Quantum Initiative Advisory Committee, a role as Scientific Coordinator of the Quantum Systems Accelerator, scientific advisory boards of the Max Planck Institute of Quantum Optics and the Joint Quantum Institute, and a column for Quanta Magazine. It also lists industry roles: Amazon Scholar at the AWS Center for Quantum Computing from 2020 to 2026, and Senior Scientist at Oratomic, Inc. from 2026. The CV gives titles and dates only, so we do not describe the work done in those roles.",
      ],
    },
    {
      heading: "The lecture notes that taught a field",
      paras: [
        "Preskill’s Caltech course, Physics 219 / Computer Science 219, Quantum Computation (formerly Physics 229), has a public page with typeset lecture notes. His biography says the notes have been online since 1997, and the first chapter on the course page is dated Fall 1997.",
        "The notes have kept changing. The course page lists a chapter revised as recently as March 2026, and it shows which parts are complete and which are not. Chapter 8, on fault-tolerant quantum computation, is listed as not yet typeset, with handwritten notes covering topics such as the toric code and fault-tolerant recovery and gates; Chapter 4, on entanglement, is marked incomplete. Lecture videos recorded in fall 2020 cover Chapters 1 to 6.",
        "The longest chapters are on quantum Shannon theory (97 pages) and quantum error correction (86 pages), which matches where his research effort has gone. A reader who wants the background to this page’s later sections, on thresholds, topological codes and oscillator codes, can find it in these chapters.",
      ],
      table: {
        caption: "Typeset chapters of Preskill’s Physics 219 notes, as listed on the course page (checked December 2026)",
        head: ["Chapter", "Topic", "Pages", "Date given"],
        rows: [
          ["1", "Introduction and Overview", "30", "Fall 1997"],
          ["2", "Foundations I: States and Ensembles", "52", "July 2015"],
          ["3", "Foundations II: Measurement and Evolution", "66", "July 2015"],
          ["4", "Quantum Entanglement (incomplete)", "70", "2001"],
          ["5", "Classical and Quantum Circuits", "54", "July 2015"],
          ["6", "Quantum Algorithms", "64", "November 2020"],
          ["7", "Quantum Error Correction", "86", "March 2026"],
          ["9", "Topological Quantum Computation", "68", "June 2004"],
          ["10", "Quantum Shannon Theory", "97", "June 2025"],
        ],
      },
    },
    {
      heading: "Why noise is the central problem",
      paras: [
        "Start with what goes wrong in a quantum computer. A qubit is a two-level system, written as a combination a|0⟩ + b|1⟩. The numbers a and b carry the information, and any stray interaction with the environment nudges them. Classical bits suffer only one kind of error, a flip from 0 to 1. Qubits suffer bit flips, phase flips (which change the sign between the |0⟩ and |1⟩ parts) and every small rotation in between.",
        "Classical computers handle errors by copying: store each bit three times and take a majority vote. Quantum mechanics blocks the direct version of this, because an unknown quantum state cannot be copied, and because measuring a qubit to check it destroys the superposition. Quantum error correction gets round both problems. It spreads one logical qubit across several physical qubits in an entangled pattern, then measures only joint properties, called syndromes, that reveal which error happened without revealing the stored information.",
        "That solves part of the problem, but not the hard part: the correction circuits are themselves noisy, and a careless design can spread one error into several. Fault tolerance designs every step so that a single fault causes at most a correctable amount of damage. The key question is then quantitative. Suppose each physical operation fails with probability p. If p is large, adding error-correcting machinery adds more failures than it removes. If p is small enough, each layer of protection helps more than it hurts, and stacking layers drives the logical error rate down as far as you like. The dividing value is the accuracy threshold. Preskill’s biography credits him, with Gottesman and others, with proving the threshold theorem.",
      ],
    },
    {
      heading: "The threshold theorem and concatenated codes",
      paras: [
        "The simplest route to a threshold uses concatenation. Take a code that corrects any single error in a block, such as a seven-qubit code. Encode each logical qubit in a block of seven. Then treat each of those physical qubits as if it were itself a logical qubit and encode it again in seven, and so on. Each level of encoding is a level of concatenation.",
        "Why does this help? With a distance-3 code, one fault in a block is corrected, so a block fails only when at least two faults land in it. If the physical failure rate is p, the block failure rate behaves like c·p² for some constant c that counts the ways two faults can combine badly. Writing ε0 = 1/c, the level-1 failure rate is ε0·(p/ε0)². Apply the same argument at the next level and the exponent doubles again. After k levels the failure rate is ε0·(p/ε0)^(2^k). If p is below ε0, raising p/ε0 to the power 2^k shrinks it extremely fast. If p is above ε0, it grows. The value ε0 is the threshold.",
        "The hard work is in the constant. Real circuits have many locations where a fault can occur: preparations, gates, waiting steps and measurements. Aliferis, Gottesman and Preskill’s 2005 paper, “Quantum accuracy threshold for concatenated distance-3 codes”, proved a version of the threshold theorem for codes that correct one error. Its abstract says the proof extends to higher-distance codes and to noise whose faults are correlated in space and time, and it introduces new criteria for judging fault-tolerant circuits that support an inductive, level-by-level analysis. Using a computer-assisted combinatorial count, the paper proved ε0 > 2.73 × 10⁻⁵ for an adversarial independent stochastic noise model, which the abstract calls “the best lower bound that has been rigorously proven so far”.",
        "It is important to read that number correctly. It is a proven lower bound under a pessimistic noise model, not an estimate of what real hardware needs. Numerical simulations of particular codes, especially surface codes, give much higher threshold values.",
      ],
      worked: {
        title: "How fast concatenation suppresses errors below the proven threshold",
        steps: [
          "Use the paper’s proven bound as the threshold: ε0 = 2.73 × 10⁻⁵. Suppose every physical operation fails with probability p = 1.0 × 10⁻⁵.",
          "Ratio: p/ε0 = 1.0 × 10⁻⁵ ÷ 2.73 × 10⁻⁵ ≈ 0.366.",
          "Level 1 (one round of seven-qubit encoding): ε0 × 0.366² ≈ 2.73 × 10⁻⁵ × 0.134 ≈ 3.7 × 10⁻⁶.",
          "Level 2: ε0 × 0.366⁴ ≈ 4.9 × 10⁻⁷.",
          "Level 3: ε0 × 0.366⁸ ≈ 8.8 × 10⁻⁹. Level 4: ε0 × 0.366¹⁶ ≈ 2.9 × 10⁻¹².",
          "Cost: with a seven-qubit code, each level multiplies the number of data qubits by 7, so level 3 needs 7³ = 343 physical qubits per logical qubit and level 4 needs 7⁴ = 2,401, before counting the extra qubits used to measure syndromes.",
          "Now repeat with p = 2.0 × 10⁻⁵, closer to the bound. The ratio is about 0.733, and the levels give about 1.5 × 10⁻⁵, 7.9 × 10⁻⁶, 2.3 × 10⁻⁶ and 1.9 × 10⁻⁷. Being close to threshold costs more levels, and so many more qubits, for the same target.",
        ],
      },
      table: {
        caption: "Logical failure rate per level, ε0·(p/ε0)^(2^k) with ε0 = 2.73 × 10⁻⁵ (our arithmetic from the formula)",
        head: ["Level k", "p = 1.0 × 10⁻⁵", "p = 2.0 × 10⁻⁵", "Data qubits (7^k)"],
        rows: [
          ["1", "3.7 × 10⁻⁶", "1.5 × 10⁻⁵", "7"],
          ["2", "4.9 × 10⁻⁷", "7.9 × 10⁻⁶", "49"],
          ["3", "8.8 × 10⁻⁹", "2.3 × 10⁻⁶", "343"],
          ["4", "2.9 × 10⁻¹²", "1.9 × 10⁻⁷", "2,401"],
        ],
      },
    },
    {
      heading: "Topological protection and topological entanglement entropy",
      paras: [
        "Concatenated codes are mathematically clean but awkward to build, because they need interactions between qubits that sit far apart. Topological codes take a different approach. Qubits sit on a flat grid and only neighbours interact. The logical information is stored in global features of the whole grid, such as whether a chain of flipped qubits stretches all the way across. Preskill’s biography credits him, with Kitaev and others, with showing that quantum information can be stored and processed using topological methods, and his 2004 lecture chapter on topological quantum computation sets out the theory.",
        "Some phases of matter have this kind of protection built in. In a topologically ordered material, the ground state is entangled in a pattern that no local measurement can detect, and its excitations can be anyons: particles whose quantum state changes in a way that depends only on how they are braided around each other. That raises a practical puzzle. If the order is invisible locally, how would you know a material has it?",
        "Kitaev and Preskill’s paper “Topological entanglement entropy”, posted on 11 October 2005 and published in Physical Review Letters (DOI 10.1103/PhysRevLett.96.110404), gave an answer based on entanglement. Take the ground state of a gapped two-dimensional system and draw a disk with a smooth boundary of length L, large compared with the correlation length. Ignore everything outside the disk and compute the von Neumann entropy S of what remains, which measures how entangled the inside is with the outside. The abstract states that S = αL − γ plus terms that vanish as L grows.",
        "The two terms mean very different things. The αL term comes from short-wavelength modes near the boundary, and the abstract calls its coefficient non-universal. The constant γ is universal, reflecting a global feature of the entanglement, and the paper derives a formula for it in terms of the medium’s superselection sectors, which in practice means the types of anyon the phase supports. A non-zero γ is a fingerprint of topological order that does not require braiding any particles.",
      ],
    },
    {
      heading: "Encoding a qubit in an oscillator",
      paras: [
        "Most error-correcting codes build one good qubit out of many imperfect two-level qubits. Gottesman, Kitaev and Preskill asked a different question in “Encoding a qubit in an oscillator”, posted on 8 August 2000 and published in Physical Review A (DOI 10.1103/PhysRevA.64.012310). An oscillator, such as a mode of light or a microwave resonator, has infinitely many energy levels and is described by two continuous variables, position q and momentum p. Could one carve a protected qubit out of that infinite space?",
        "The paper’s abstract says yes. The codes embed a finite-dimensional code space in the infinite-dimensional space of an oscillator and use the noncommutative geometry of phase space to protect against small shifts in q and p. The idea is a grid. The logical zero state is a comb of narrow peaks in position at even multiples of a spacing, and logical one is the same comb moved by one step. A small shift pushes the peaks slightly off the grid. Measuring the position modulo the spacing tells you how far they moved, and you push them back, without learning whether the state was zero or one. The same structure in momentum protects against the other kind of error.",
        "The abstract makes three further points. In optical systems, fault-tolerant universal computation on the protected subspace can be done with linear optics, squeezing, homodyne detection and photon counting, but preparing the encoded states needs a nonlinear coupling between modes. Versions of the code exist for finite d-level systems, protecting against shifts in amplitude or phase. And the codes give lower bounds on the quantum capacity of Gaussian channels, standard models of loss and noise in optical communication.",
        "The authors’ initials gave the construction its name, GKP code, one of the main examples of a bosonic code. Its practical difficulty is the one the abstract flags: preparing good approximations to the ideal grid states needs nonlinear operations.",
      ],
      worked: {
        title: "How large a shift a square GKP code can correct",
        steps: [
          "In the standard square GKP code, written in units where position and momentum have commutator i, logical |0⟩ has position peaks at q = 2n√π and logical |1⟩ has peaks at q = (2n + 1)√π, for whole numbers n.",
          "√π ≈ 1.772, so the |0⟩ peaks sit at 0, ±3.545, ±7.090 and so on, and the |1⟩ peaks sit halfway between them at ±1.772, ±5.317 and so on.",
          "Adjacent peaks of the two code words are √π ≈ 1.772 apart. A shift u is corrected by moving each peak to the nearest multiple of √π. This gives the right answer as long as the peak is still nearer its own position than the neighbouring one.",
          "So correction succeeds for |u| < √π/2 ≈ 0.886. A shift of 0.5 is corrected; a shift of 1.0 moves a |0⟩ peak nearer a |1⟩ position and causes a logical bit flip.",
          "By the same argument in momentum, phase-type errors are corrected for momentum shifts smaller than √π/2 ≈ 0.886.",
        ],
      },
    },
    {
      heading: "Naming the goal: quantum supremacy and the entanglement frontier",
      paras: [
        "On 26 March 2012 Preskill posted “Quantum computing and the entanglement frontier” (arXiv:1203.5813). Its abstract frames quantum information science as the exploration of very complex quantum states, the entanglement frontier. The motivation is a belief the abstract calls widely believed but unproven: that classical computers cannot efficiently simulate highly entangled quantum systems.",
        "The abstract states a hope to hasten the era of quantum supremacy, when controlled quantum systems can perform tasks beyond what classical systems can do. It suggests two routes. One is running an algorithm with a super-polynomial speedup over the best classical methods. The other, possibly quicker, is simulating exotic states of strongly correlated quantum matter. Both need machines that stay coherent long enough, and the abstract names the options: quantum error-correcting codes on conventional hardware, nonabelian anyons in solid-state systems, or both.",
        "The word was quickly adopted for experiments designed to cross that line, and it was also criticised; quantum advantage has become a common alternative, and our guide to quantum advantage versus supremacy covers the debate. What matters here is what the 2012 abstract actually asks for: a demonstrated task beyond classical reach, not necessarily a useful one. Because classical hardness is a belief rather than a theorem, supremacy claims can be eroded when better classical simulations are found, and the abstract’s own wording flags exactly this weakness. It closes by arguing that only exploring the entanglement frontier will tell us whether nature offers resources far beyond what classical physics allows.",
      ],
      worked: {
        title: "Why simulating 50 entangled qubits strains classical memory",
        steps: [
          "A general state of n qubits needs 2ⁿ complex amplitudes. For n = 50, that is 2⁵⁰ = 1,125,899,906,842,624 amplitudes.",
          "Store each amplitude as two 64-bit numbers (real and imaginary parts), so 16 bytes each.",
          "Memory: 2⁵⁰ × 16 bytes ≈ 1.8 × 10¹⁶ bytes, about 18 petabytes.",
          "Add three qubits: 2⁵³ × 16 bytes ≈ 1.4 × 10¹⁷ bytes, about 144 petabytes. Each extra qubit doubles the cost.",
          "Caveat: this is the cost of the most direct method. Classical algorithms that exploit limited entanglement or noise can be far cheaper, which is why supremacy claims depend on the specific task and on the best classical method known at the time.",
        ],
      },
    },
    {
      heading: "The NISQ era",
      paras: [
        "Six years later Preskill gave an assessment of where the hardware actually stood. “Quantum Computing in the NISQ era and beyond” was first posted on 2 January 2018 (arXiv:1801.00862) and published in Quantum 2, 79 later that year. Its abstract opens with the sentence “Noisy Intermediate-Scale Quantum (NISQ) technology will be available in the near future.”",
        "The abstract describes the expected machines: processors with about 50 to 100 qubits that may be able to perform tasks beyond today’s classical digital computers, but where noise in the gates limits the size of circuits that can be run reliably. Intermediate-scale refers to the qubit count, large enough that brute-force classical simulation is hard, small enough that full error correction is out of reach. Noisy refers to the lack of that error correction.",
        "The paper was balanced. It says NISQ devices will be useful tools for exploring many-body quantum physics and may have other applications, then adds that “the 100-qubit quantum computer will not change the world right away”. It calls such machines a significant step, and urges continued work on gate accuracy, with fully fault-tolerant quantum computing as the long-term aim. The worked example shows why circuit size, not qubit count alone, is the limit.",
      ],
      worked: {
        title: "A rough circuit budget for a NISQ device",
        steps: [
          "Assume each gate fails independently with probability 0.1%, that is p = 0.001, and that a single failure ruins the run. This is a simple illustration, not a model of any specific device.",
          "The chance that a circuit of N gates has no failure is (1 − p)ᴺ.",
          "N = 100 gates: 0.999¹⁰⁰ ≈ 0.905, so about 90% of runs are clean.",
          "N = 1,000 gates, for example 100 qubits with 10 layers of gates: 0.999¹⁰⁰⁰ ≈ 0.368, close to e⁻¹. Only about a third of runs are clean.",
          "N = 10,000 gates: 0.999¹⁰⁰⁰⁰ ≈ 4.5 × 10⁻⁵, fewer than 5 clean runs in 100,000.",
          "Rule of thumb: without error correction, useful circuits hold roughly 1/p gates. At p = 0.001 that is about 1,000 gates, far below what large algorithms such as factoring need.",
        ],
      },
    },
    {
      heading: "Learning from quantum experiments: classical shadows",
      paras: [
        "A different problem appears once quantum devices grow. How do you check what state the machine actually produced? Full quantum state tomography reconstructs every number in the state, but the number of measurements grows exponentially with the number of qubits, so it becomes impossible beyond a handful of qubits.",
        "Huang, Kueng and Preskill’s paper “Predicting Many Properties of a Quantum System from Very Few Measurements”, posted on 18 February 2020 and published with DOI 10.1038/s41567-020-0932-7, proposed a way round this. Instead of reconstructing the whole state, measure each copy in a randomly chosen basis and record the outcome. From these records you build a compact classical description, a classical shadow, that can be used to estimate many properties of the state afterwards.",
        "The abstract lists the main features. To predict M different functions of the state with high success probability, about log M measurements suffice. That count does not depend on the size of the system, and the authors say it matches information-theoretic lower bounds. The properties can be chosen after the measurements are done. The paper backs this with numerical experiments on fidelities, entanglement entropies, two-point correlations, local observables and the energy variance of local Hamiltonians.",
        "The fine print matters. Independence from system size holds for the kinds of properties the method suits, such as local observables, and the constants depend on each property. Classical shadows do not make every global property cheap to learn, but they turn checking many local quantities on a large device from impossible into routine. His CV lists a 2025 Frontiers of Science Award shared with Huang and Kueng.",
      ],
    },
    {
      heading: "Black holes, a bet and how fast information escapes",
      paras: [
        "On 6 February 1997 in Pasadena, Stephen Hawking, Kip Thorne and Preskill signed a wager that Preskill keeps on his website. Hawking and Thorne held that information swallowed by a black hole stays hidden from the outside universe, even as the hole evaporates. Preskill held that a mechanism for the information to be released must and will be found in the correct theory of quantum gravity. Formally, the bet asked whether a pure quantum state that collapses to form a black hole always ends, after evaporation, in a pure state. The loser was to give the winner “an encyclopedia of the winner’s choice”.",
        "On 21 July 2004, at the GR17 meeting in Dublin, Hawking conceded. Preskill’s note dated 24 July says Hawking gave him the eighth edition of Total Baseball: the Ultimate Baseball Encyclopedia, and that Thorne had not yet decided whether to concede. Preskill did not claim that Hawking’s new argument settled the physics. He wrote: “I don’t understand this argument well enough to attempt to summarize it here.” He expected lingering questions about how information escapes.",
        "In 2007 Preskill and Patrick Hayden attacked that mechanism using quantum information theory. “Black holes as mirrors: quantum information in random subsystems” (arXiv:0708.4025, posted 29 August 2007) assumes that a black hole’s internal dynamics are unitary and mix information rapidly, and that whoever is trying to recover the information has unlimited control over the emitted Hawking radiation. Under those assumptions, once the black hole has radiated half of its initial entropy, a new piece of quantum information thrown in shows up in the radiation very quickly. Information thrown in earlier stays hidden until that halfway point and then emerges quickly.",
        "The reasoning comes from coding theory: the abstract notes that typical local quantum circuits act as efficient encoders for quantum error-correcting codes that come close to the capacity of the erasure channel. It is also careful about limits: its estimate of how long a black hole retains information rests on speculative assumptions about the dynamics, and it is only marginally consistent with black hole complementarity.",
      ],
    },
    {
      heading: "Where fault tolerance stands in 2026",
      paras: [
        "The threshold theorem says that error correction wins once hardware is good enough, and that bigger codes then give exponentially smaller logical error rates. For two decades this was a theorem without a clean experiment. A paper submitted on 24 August 2024 by Rajeev Acharya and colleagues, “Quantum error correction below the surface code threshold” (arXiv:2408.13687, DOI 10.1038/s41586-024-08449-y), reported that behaviour in superconducting processors.",
        "The abstract gives the key numbers. A distance-7 surface code memory using 101 qubits had a logical error of 0.143% ± 0.003% per cycle of error correction. Each increase of the code distance by two cut the logical error by a factor Λ = 2.14 ± 0.02. The logical qubit’s lifetime exceeded that of the best physical qubit by a factor of 2.4 ± 0.3. A distance-5 memory ran with a real-time decoder whose average latency was 63 microseconds, sustained for up to a million cycles, with a cycle time of 1.1 microseconds. These are the team’s reported results.",
        "This is the scaling the threshold theorem predicts, observed directly, but it is not yet a useful fault-tolerant computer. A logical error rate of about 10⁻³ per cycle is far from what long algorithms need, and the experiment protected memory, not a full set of logical gates. Preskill’s own lecture chapter on quantum error correction was revised in March 2026, while Chapter 8 on fault tolerance is still handwritten. His public framing, from the NISQ paper onward, has been that full fault tolerance is the real goal and that intermediate devices are a step, not the destination.",
      ],
      table: {
        caption: "Reported results from arXiv:2408.13687 (submitted 24 August 2024)",
        head: ["Quantity", "Reported value"],
        rows: [
          ["Largest code", "Distance-7 surface code, 101 qubits"],
          ["Logical error per cycle (distance 7)", "0.143% ± 0.003%"],
          ["Error suppression per distance step of 2 (Λ)", "2.14 ± 0.02"],
          ["Logical lifetime vs best physical qubit", "2.4 ± 0.3 times longer"],
          ["Real-time decoder latency (distance 5)", "63 μs average, up to a million cycles"],
          ["Error-correction cycle time", "1.1 μs"],
        ],
      },
      worked: {
        title: "Extrapolating the 2024 result (assuming Λ stays at 2.14)",
        steps: [
          "Start from the reported distance-7 logical error: 0.143% per cycle, that is 1.43 × 10⁻³.",
          "Each step of distance +2 divides the error by Λ = 2.14. Distance 9: 0.143% ÷ 2.14 ≈ 0.067%. Distance 11: ≈ 0.031%.",
          "Distance 15: 0.143% ÷ 2.14⁴ ≈ 0.0068%, about 6.8 × 10⁻⁵ per cycle.",
          "Distance 27: 0.143% ÷ 2.14¹⁰ ≈ 7.1 × 10⁻⁵ %, about 7 × 10⁻⁷ per cycle.",
          "Qubit cost: a rotated surface code of distance d uses 2d² − 1 qubits (data plus measurement), so d = 15 needs 449 and d = 27 needs 1,457 per logical qubit. The paper’s 101 qubits at d = 7 is a little above the bare count of 97.",
          "This is an extrapolation, not a result. Reaching much lower error rates would need Λ to hold or improve over many more distance steps, and correlated errors could break the simple pattern.",
        ],
      },
    },
  ],
  keyContributions: [
    {
      title: "Accuracy threshold for fault-tolerant quantum computing",
      year: "rigorous bound 2005",
      description:
        "His Caltech biography credits him, with Daniel Gottesman and others, with proving the quantum accuracy threshold theorem: below a fixed error rate per operation, arbitrarily long quantum computations can be made reliable. His 2005 paper with Panos Aliferis and Gottesman gave a new proof for concatenated distance-3 codes, extended it to correlated noise, and proved a threshold above 2.73 × 10⁻⁵ for adversarial independent stochastic noise, then the best rigorous lower bound.",
    },
    {
      title: "GKP code: a qubit inside an oscillator",
      year: "2000 (published 2001)",
      description:
        "With Gottesman and Alexei Kitaev he showed how to protect a qubit stored in a continuous-variable system, such as a light mode, against small shifts in position and momentum. The paper explained how fault-tolerant universal computation could then use linear optics, squeezing, homodyne detection and photon counting, identified preparing the encoded states as the step needing nonlinear coupling, and used the codes to bound the quantum capacity of Gaussian channels.",
    },
    {
      title: "Topological entanglement entropy",
      year: "2005 (published 2006)",
      description:
        "With Kitaev he showed that the entanglement entropy of a disk in a gapped two-dimensional topological phase has the form S = αL − γ, where L is the boundary length. The coefficient α depends on details, but the constant γ is universal and is fixed by the phase’s superselection sectors. A non-zero γ gives a way to identify topological order from the ground state alone, without braiding particles.",
    },
    {
      title: "Quantum supremacy and the entanglement frontier",
      year: "2012",
      description:
        "In “Quantum computing and the entanglement frontier” he named quantum supremacy: the point where controlled quantum systems perform tasks beyond classical reach. He tied it to an unproven but widely held belief that classical computers cannot efficiently simulate highly entangled systems, and named routes to it, from super-polynomial speedups to simulating strongly correlated matter, along with the need for error correction or anyons to fight decoherence.",
    },
    {
      title: "The NISQ framework",
      year: "2018",
      description:
        "His paper in Quantum introduced Noisy Intermediate-Scale Quantum technology for processors of about 50 to 100 qubits without error correction, whose gate noise limits circuit size. It argued that such devices would be useful for exploring many-body physics and possibly more, but would not change the world right away, and that the long-term aim must remain fault-tolerant quantum computing.",
    },
    {
      title: "Classical shadows",
      year: "2020",
      description:
        "With Hsin-Yuan Huang and Richard Kueng he introduced classical shadows: random measurements turned into a compact classical record from which many properties of a quantum state can be predicted. About log M measurements suffice for M properties, independent of system size for suitable properties, and the properties can be chosen after measuring. His CV lists a 2025 Frontiers of Science Award shared with Huang and Kueng.",
    },
    {
      title: "Hayden–Preskill information recovery",
      year: "2007",
      description:
        "With Patrick Hayden he argued, using quantum coding theory, that if black hole dynamics are unitary and mix information rapidly, information thrown into a black hole that has already emitted half its entropy reappears in the radiation very quickly. The paper flagged its dynamical assumptions as speculative and noted its result was only marginally consistent with black hole complementarity.",
    },
  ],
  honors: [
    { year: "1971", name: "Highland Park High School Valedictorian" },
    { year: "1974", name: "Kusaka Memorial Prize in Physics, Princeton University (also 1975)" },
    { year: "1975", name: "National Science Foundation Graduate Fellowship (1975–78)" },
    { year: "1982", name: "Alfred P. Sloan Foundation Fellowship (1982–86)" },
    { year: "1984", name: "NSF Presidential Young Investigator (1984–89)" },
    { year: "1991", name: "Fellow, American Physical Society; Associated Students of Caltech Teaching Award (1990–91, again 2001–02)" },
    { year: "2002", name: "Lorentz Chair, University of Leiden" },
    { year: "2014", name: "Member, U.S. National Academy of Sciences" },
    { year: "2017", name: "Josiah Willard Gibbs Lecturer, American Mathematical Society" },
    { year: "2023", name: "Dirac Lecturer, University of Cambridge" },
    { year: "2024", name: "John Stewart Bell Prize for Research on Fundamental Issues in Quantum Mechanics" },
    { year: "2024", name: "Wolfgang Pauli Lecturer, ETH Zurich" },
    { year: "2025", name: "Frontiers of Science Award (shared with Hsin-Yuan Huang and Richard Kueng)" },
    { year: "2025", name: "Academic Pioneer in Quantum Award, Quantum World Congress" },
    { year: "2025", name: "Clarivate Highly Cited Researcher (also 2026)" },
  ],
  publications: [
    {
      title: "Encoding a qubit in an oscillator (with D. Gottesman and A. Kitaev)",
      year: "2001",
      venue: "Physical Review A 64, 012310; arXiv:quant-ph/0008040",
      url: "https://arxiv.org/abs/quant-ph/0008040",
    },
    {
      title: "Quantum accuracy threshold for concatenated distance-3 codes (with P. Aliferis and D. Gottesman)",
      year: "2005",
      venue: "arXiv:quant-ph/0504218",
      url: "https://arxiv.org/abs/quant-ph/0504218",
    },
    {
      title: "Topological entanglement entropy (with A. Kitaev)",
      year: "2006",
      venue: "Physical Review Letters 96, 110404; arXiv:hep-th/0510092",
      url: "https://arxiv.org/abs/hep-th/0510092",
    },
    {
      title: "Black holes as mirrors: quantum information in random subsystems (with P. Hayden)",
      year: "2007",
      venue: "arXiv:0708.4025; DOI 10.1088/1126-6708/2007/09/120",
      url: "https://arxiv.org/abs/0708.4025",
    },
    {
      title: "Quantum computing and the entanglement frontier",
      year: "2012",
      venue: "arXiv:1203.5813",
      url: "https://arxiv.org/abs/1203.5813",
    },
    {
      title: "Quantum Computing in the NISQ era and beyond",
      year: "2018",
      venue: "Quantum 2, 79; arXiv:1801.00862",
      url: "https://arxiv.org/abs/1801.00862",
    },
    {
      title: "Predicting many properties of a quantum system from very few measurements (with H.-Y. Huang and R. Kueng)",
      year: "2020",
      venue: "DOI 10.1038/s41567-020-0932-7; arXiv:2002.08953",
      url: "https://arxiv.org/abs/2002.08953",
    },
  ],
  legacy: [
    "Preskill’s most lasting technical contribution is to the case that fault-tolerant quantum computing is possible in principle. The threshold theorem, which his biography credits to him with Gottesman and others, and the rigorous bound in his 2005 paper with Aliferis and Gottesman turned a hope into a statement with assumptions and numbers. The 2024 surface code experiment that showed logical errors falling as codes grew is a direct test of the behaviour it predicts.",
    "His second legacy is vocabulary. Quantum supremacy, named in his 2012 paper, and NISQ, defined in his 2018 paper, gave researchers, funders and journalists shared words for two distinct milestones: beating classical computers at some task, and building machines that are large but uncorrected.",
    "Third is teaching and institution building. His Physics 219 notes, online since 1997 and still being revised in 2026, gave students everywhere a free route into the subject. He founded Caltech’s Institute for Quantum Information in 2000, has directed IQIM since 2014, and his biography counts more than 60 PhD students and more than 60 postdoctoral scholars mentored at Caltech.",
    "Finally, his work helped join two fields that once had little to say to each other. The information bet with Hawking and Thorne, the Hayden–Preskill analysis of how black holes release information, and the codes built with Pastawski, Yoshida and Harlow to capture features of spacetime all treat gravity questions as questions about quantum information.",
  ],
  misconceptions: [
    {
      myth: "Preskill alone proved that fault-tolerant quantum computing is possible.",
      fact: "His Caltech biography says he proved the threshold theorem with Daniel Gottesman and others. His specific later contribution, with Aliferis and Gottesman in 2005, was a new proof for concatenated distance-3 codes and a rigorous lower bound of 2.73 × 10⁻⁵ under an adversarial noise model.",
    },
    {
      myth: "Quantum supremacy means a quantum computer that is better than classical computers at useful tasks.",
      fact: "His 2012 paper used the term for controlled quantum systems doing tasks beyond classical reach, not necessarily useful tasks. His 2018 NISQ paper said plainly that the 100-qubit quantum computer will not change the world right away.",
    },
    {
      myth: "Hawking’s 2004 concession settled the black hole information problem.",
      fact: "Preskill accepted the encyclopedia but wrote that he did not understand Hawking’s argument well enough to summarise it, and expected lingering questions about how information escapes. Thorne had not decided whether to concede when Preskill wrote his note.",
    },
    {
      myth: "The threshold is a single number that applies to every quantum computer.",
      fact: "Threshold values depend on the code, the noise model and what is being proven. The 2.73 × 10⁻⁵ figure is a rigorous lower bound for concatenated distance-3 codes under pessimistic noise; simulations of surface codes give much higher values, and the 2024 experiment reported operating below the surface code threshold.",
    },
  ],
  faq: [
    {
      q: "What is John Preskill best known for?",
      a: "Within quantum computing, he is known for work on fault tolerance, including the threshold theorem with Daniel Gottesman and others and a rigorous threshold bound with Panos Aliferis and Gottesman; for the GKP oscillator code with Gottesman and Kitaev; and for naming quantum supremacy (2012) and the NISQ era (2018). Outside quantum computing he is known for early work on magnetic monopoles in cosmology, axion dark matter and quantum hair on black holes, and for his 1997 information bet with Stephen Hawking and Kip Thorne.",
    },
    {
      q: "What does NISQ stand for?",
      a: "NISQ stands for Noisy Intermediate-Scale Quantum. Preskill introduced it in a paper first posted in January 2018 and published in Quantum later that year. Intermediate-scale meant processors of about 50 to 100 qubits, big enough to be hard to simulate classically. Noisy meant that they lack error correction, so gate errors limit how long a circuit can run before the result is unreliable. The paper expected such devices to help explore many-body physics but not to change the world right away.",
    },
    {
      q: "Did Preskill invent the term quantum supremacy?",
      a: "His March 2012 paper “Quantum computing and the entanglement frontier” gives the name quantum supremacy to the era in which controlled quantum systems perform tasks beyond what classical systems can do. The term was widely adopted and also criticised for the word supremacy, and many researchers now prefer quantum advantage. The 2012 abstract linked the goal to a widely believed but unproven idea that classical computers cannot efficiently simulate highly entangled quantum systems.",
    },
    {
      q: "What is the quantum threshold theorem in simple terms?",
      a: "It says that if every physical operation in a quantum computer fails with a probability below some fixed value, the threshold, then error correction can make the overall computation as reliable as you want, at a cost in extra qubits that grows only moderately with the length of the computation. Above the threshold, adding error correction makes things worse. Preskill’s 2005 paper with Aliferis and Gottesman proved that for concatenated distance-3 codes under adversarial independent noise the threshold is above 2.73 × 10⁻⁵.",
    },
    {
      q: "What was the Hawking–Thorne–Preskill bet?",
      a: "On 6 February 1997 in Pasadena, Hawking and Thorne bet that information swallowed by a black hole stays hidden even after the hole evaporates; Preskill bet that quantum gravity would reveal how it is released. The loser was to give an encyclopedia of the winner’s choice. Hawking conceded on 21 July 2004 at the GR17 meeting in Dublin and gave Preskill the eighth edition of Total Baseball. Preskill wrote that Thorne had not yet decided whether to concede.",
    },
    {
      q: "What are classical shadows and why did they matter?",
      a: "Classical shadows, introduced by Huang, Kueng and Preskill in 2020, are compact classical records built from random measurements of a quantum state. From them you can estimate many properties of the state afterwards, with about log M measurements for M properties and, for suitable properties, no dependence on system size. This made it practical to check large quantum devices without full tomography, which needs exponentially many measurements. His CV lists a 2025 Frontiers of Science Award shared with Huang and Kueng.",
    },
    {
      q: "Are Preskill’s quantum computation lecture notes still available?",
      a: "Yes. The page for Caltech’s Physics 219 / Computer Science 219 course lists typeset chapters from an introduction dated Fall 1997 to a quantum error correction chapter revised in March 2026. Chapter 8, on fault tolerance, is listed as not yet typeset, with handwritten notes instead, and lecture videos recorded in fall 2020 cover Chapters 1 to 6.",
    },
    {
      q: "What nationality is John Preskill?",
      a: "None of the pages we opened states his citizenship, so we do not give one. His Caltech CV says he was born on 19 January 1953 in Highland Park, Illinois, USA, and records his education at Princeton and Harvard and his career at Harvard and Caltech. We have not inferred a nationality from his birthplace or career.",
    },
  ],
  famousQuote: {
    text: "the 100-qubit quantum computer will not change the world right away",
    source: "John Preskill, abstract of “Quantum Computing in the NISQ era and beyond” (arXiv:1801.00862; Quantum 2, 79, 2018)",
  },
  related: [
    { label: "NISQ", href: "/dictionary/nisq" },
    { label: "Quantum supremacy", href: "/dictionary/quantum-supremacy" },
    { label: "Quantum advantage vs supremacy", href: "/learn/quantum-advantage-vs-supremacy" },
    { label: "Threshold theorem", href: "/dictionary/threshold-theorem" },
    { label: "Concatenated code", href: "/dictionary/concatenated-code" },
    { label: "GKP qubit", href: "/dictionary/gkp-qubit" },
    { label: "Surface code", href: "/dictionary/surface-code" },
    { label: "Classical shadow", href: "/dictionary/classical-shadow" },
    { label: "Entanglement entropy", href: "/dictionary/entanglement-entropy" },
    { label: "The path to fault tolerance", href: "/learn/path-to-fault-tolerance" },
  ],
  relatedPeople: ["daniel-gottesman", "alexei-kitaev", "peter-shor", "scott-aaronson", "john-martinis", "emanuel-knill"],
  reviewed: "December 2026",
  sources: [
    {
      title: "John Preskill, biography (Caltech personal site)",
      url: "https://preskill.caltech.edu/bio.html",
      note: "Checked degrees (Princeton A.B. 1975, Harvard PhD 1980 under Steven Weinberg), Caltech faculty from 1983, MacArthur and Feynman professorships, IQI founded 2000 and merged into IQIM in 2011, research list (monopoles, axions, quantum hair, threshold theorem, topological methods, GKP, Hayden–Preskill, spacetime codes, classical shadows), notes online since 1997, 60+ students and postdocs.",
    },
    {
      title: "John Preskill, curriculum vitae (Caltech personal site)",
      url: "https://preskill.caltech.edu/cv.html",
      note: "Checked birth date and place (19 January 1953, Highland Park, Illinois), dated positions at Harvard and Caltech, directorships of IQI, CPI and IQIM, AWS and Oratomic roles, service roles, and the dated honours and lectureships used here. It does not state citizenship.",
    },
    {
      title: "Physics 219 / Computer Science 219, Quantum Computation: course page",
      url: "https://preskill.caltech.edu/ph219/",
      note: "Checked course number and former number, the typeset chapter list with page counts and dates, the untypeset Chapter 8 on fault tolerance and its handwritten topics, and the fall 2020 lecture videos.",
    },
    {
      title: "Gottesman, Kitaev and Preskill, “Encoding a qubit in an oscillator”, arXiv abstract",
      url: "https://arxiv.org/abs/quant-ph/0008040",
      note: "Checked authors, posting date (8 August 2000), DOI 10.1103/PhysRevA.64.012310, and the abstract’s claims on shift protection, optical implementation, nonlinear state preparation, d-level versions and Gaussian channel capacity.",
    },
    {
      title: "Aliferis, Gottesman and Preskill, “Quantum accuracy threshold for concatenated distance-3 codes”, arXiv abstract",
      url: "https://arxiv.org/abs/quant-ph/0504218",
      note: "Checked authors, posting date (28 April 2005), the extension to higher distance and correlated noise, the computer-assisted analysis, and the rigorous bound of 2.73 × 10⁻⁵ for adversarial independent stochastic noise.",
    },
    {
      title: "Kitaev and Preskill, “Topological entanglement entropy”, arXiv abstract",
      url: "https://arxiv.org/abs/hep-th/0510092",
      note: "Checked authors, posting date (11 October 2005), DOI 10.1103/PhysRevLett.96.110404, and the form S = αL − γ with α non-universal and γ universal and set by superselection sectors.",
    },
    {
      title: "Hayden and Preskill, “Black holes as mirrors: quantum information in random subsystems”, arXiv abstract",
      url: "https://arxiv.org/abs/0708.4025",
      note: "Checked authors, posting date (29 August 2007), DOI, the assumptions (unitary, rapidly mixing dynamics; unlimited control of radiation), the half-entropy result, the erasure-channel coding point and the stated caveats.",
    },
    {
      title: "Preskill, “Quantum computing and the entanglement frontier”, arXiv abstract",
      url: "https://arxiv.org/abs/1203.5813",
      note: "Checked posting date (26 March 2012), the entanglement frontier framing, the unproven classical hardness belief, and the naming of quantum supremacy with its two proposed routes.",
    },
    {
      title: "Preskill, “Quantum Computing in the NISQ era and beyond”, arXiv abstract",
      url: "https://arxiv.org/abs/1801.00862",
      note: "Checked versions (2 January to 31 July 2018), journal reference Quantum 2, 79, the 50–100 qubit description, and the exact wording of the quoted sentences.",
    },
    {
      title: "Huang, Kueng and Preskill, “Predicting Many Properties of a Quantum System from Very Few Measurements”, arXiv abstract",
      url: "https://arxiv.org/abs/2002.08953",
      note: "Checked authors, posting date (18 February 2020), DOI 10.1038/s41567-020-0932-7, the log M measurement scaling, independence from system size and the numerical tests listed.",
    },
    {
      title: "The information bet (wager text on Preskill’s Caltech site)",
      url: "https://www.preskill.caltech.edu/info_bet.html",
      note: "Checked the parties, date and place (6 February 1997, Pasadena), each side’s position, the pure-state formulation and the encyclopedia stakes.",
    },
    {
      title: "Preskill, “On Hawking’s Concession” (24 July 2004)",
      url: "https://www.preskill.caltech.edu/jp_24jul04.html",
      note: "Checked the concession date and place (21 July 2004, GR17 in Dublin), the Total Baseball encyclopedia, Thorne not yet conceding, and Preskill’s quoted reservation about Hawking’s argument.",
    },
    {
      title: "Acharya et al., “Quantum error correction below the surface code threshold”, arXiv abstract",
      url: "https://arxiv.org/abs/2408.13687",
      note: "Checked submission date (24 August 2024), first author, DOI, and the reported distance-7 logical error, Λ, lifetime gain, decoder latency, million-cycle run and cycle time.",
    },
  ],
};
