import type { Person } from "../people";

export const person: Person = {
  slug: "ashley-montanaro",
  name: "Ashley Montanaro",
  nationality: "Not stated in the sources we checked",
  field: "Theoretical computer science: quantum algorithms, quantum computational complexity, near-term quantum simulation",
  affiliations: [
    "University of Bristol (doctorate supervised by Richard Jozsa; author note gives graduation in 2008)",
    "University of Cambridge (postdoctoral fellow)",
    "University of Bristol, Department of Computer Science (Lecturer; EPSRC Early Career Fellow from 2014)",
    "University of Bristol, School of Mathematics (Reader, later Professor of Quantum Computation)",
    "Phasecraft (co-founder, 2019; chief executive)",
  ],
  era: "modern",
  shortBio:
    "Bristol professor of quantum computation and Phasecraft co-founder who mapped where quantum algorithms give real speedups and designed Hubbard-model simulations for early hardware.",
  whyTheyMatter:
    "Ashley Montanaro works on a practical question with a theoretical core: for which problems does a quantum computer actually beat a classical one, and by how much? His 2015 survey “Quantum algorithms: an overview” is a compact map of the known speedups. In the same year he showed that a quantum computer can speed up Monte Carlo estimation almost quadratically in a very general setting, and that quantum walks can speed up backtracking search, the method behind many SAT solvers. With Aram Harrow he reviewed quantum supremacy proposals for Nature in 2017. Since co-founding Phasecraft in 2019 he has led work on simulating the Fermi-Hubbard model on near-term devices, including a 16-qubit experiment on a Google processor published in 2022.",
  life: [
    { year: "2008", event: "Graduates from the University of Bristol, where his doctoral research in quantum computing was supervised by Richard Jozsa. He then holds a postdoctoral fellowship at the University of Cambridge; no source we opened gives its dates." },
    { year: "2013", event: "On 8 October, with Ronald de Wolf, posts “A Survey of Quantum Property Testing” on arXiv; revised versions follow until 2018." },
    { year: "2014", event: "On 20 May, as a Lecturer in Bristol’s Department of Computer Science, is announced as the holder of an EPSRC Early Career Fellowship for a £1 million project, “New insights in quantum algorithms and complexity”, which runs from 2014 to 2019." },
    { year: "2015", event: "Posts three single-author papers: “Quantum speedup of Monte Carlo methods” (27 April), “Quantum walk speedup of backtracking algorithms” (8 September) and “Quantum algorithms: an overview” (13 November)." },
    { year: "2016", event: "Begins a term on the steering committee of QIP, the main annual conference in quantum information processing, which his homepage lists as 2016–2018." },
    { year: "2017", event: "Receives the London Mathematical Society’s Whitehead Prize, according to the ERC’s 2019 biography of him." },
    { year: "2017", event: "“Quantum computational supremacy”, a review written with Aram Harrow for a Nature Insight collection on quantum software, appears in Nature volume 549 on 14 September." },
    { year: "2019", event: "Co-founds the quantum software company Phasecraft with Toby Cubitt and John Morton of UCL; the company receives pre-seed funding early in the year and starts out in Bristol’s Quantum Technology Innovation Centre." },
    { year: "2019", event: "On 1 May his ERC Consolidator project QAFA, “Quantum Algorithms from Foundations to Applications”, begins with €1,859,312 of ERC funding. An ERC article of 4 November describes him as Reader in Quantum Computation at Bristol." },
    { year: "2019", event: "On 12 December, with Chris Cade, Lana Mineh and Stasja Stanisic, posts “Strategies for solving the Fermi-Hubbard model on near-term quantum computers”." },
    { year: "2020", event: "The Fermi-Hubbard strategies paper is published in Physical Review B as an Editors’ Suggestion. Phasecraft announces a £3.7 million seed round led by LocalGlobe." },
    { year: "2022", event: "On 11 October a Phasecraft and Google Quantum AI team including Montanaro publishes in Nature Communications a 16-qubit study of Fermi-Hubbard ground states on Google’s Rainbow processor." },
    { year: "2023", event: "Phasecraft raises Series A funding of more than £13 million and moves into its own offices in central Bristol." },
    { year: "2024", event: "The ERC QAFA project ends on 30 April. Phasecraft opens a Washington DC office. His Bristol profile lists a STOC 2024 paper with Changpeng Shao on query complexities of functions of matrices." },
    { year: "2025", event: "On 2 September the University of Bristol announces a $34 million Series B round for Phasecraft, where Montanaro is chief executive." },
  ],
  story: [
    {
      heading: "A Bristol doctorate under Richard Jozsa",
      paras: [
        "Montanaro trained in quantum computing at the University of Bristol, where his doctoral supervisor was Richard Jozsa, co-author of the Deutsch–Jozsa algorithm and of the quantum teleportation protocol. The author note attached to one of his journal articles says he graduated from Bristol in 2008 under Jozsa. After the doctorate he held a postdoctoral fellowship at the University of Cambridge. None of the pages we opened gives the dates of that fellowship, the title of his thesis or his earlier education, so those details are left out here.",
        "His own homepage describes his interests in three lines: the theory of quantum computing, especially quantum algorithms and computational complexity; quantum query and communication complexity; and classical algorithms and complexity. That third item matters for understanding his work. To say that a quantum algorithm is faster, you must know the best classical algorithm for the same task and which resource you are counting: black-box calls, bits communicated or gates.",
        "By May 2014 he was back at Bristol as a Lecturer in the Department of Computer Science, a member of the Algorithms team in the Intelligent Systems Laboratory and of a cross-departmental group on quantum computation and information. He later moved to the School of Mathematics, where the European Research Council described him in November 2019 as Reader in Quantum Computation. His current Bristol page gives his title as Professor of Quantum Computation, and his homepage lists him as a member of the Quantum Information Theory research group. The same ERC article said he had worked in quantum computing for 15 years and published more than 50 papers.",
        "Bristol’s research portal lists several doctoral theses he supervised. Among them are Chris Cade’s thesis on quantum algorithms and complexity in non-standard models, Stephen Piddock’s on the complexity and simulation of many-body quantum systems (co-supervised with Raphael Clifford), Sam Pallister’s on verifying quantum systems (with Noah Linden) and Lana Mineh’s on solving the Hubbard model with the variational quantum eigensolver. Cade and Mineh later appear as co-authors on his Fermi-Hubbard work, which shows how the group’s theory students fed directly into the near-term simulation programme described below.",
      ],
    },
    {
      heading: "Fellowships, a prize and work for the community",
      paras: [
        "Two large grants framed his first decade as an independent researcher. On 20 May 2014 Bristol announced that he had won an EPSRC Early Career Fellowship for a £1 million project called “New insights in quantum algorithms and complexity”. The stated aim was to design new quantum algorithms and protocols and to find general principles that tell you which problems can gain a quantum advantage. The project listed collaborators at MIT, the University of Technology Sydney and Bristol’s Centre for Quantum Photonics, the last chosen so that some algorithms could be tried on real photonic hardware. The ERC later recorded the fellowship as running from 2014 to 2019.",
        "In 2019 he started an ERC Consolidator Grant, project QAFA, “Quantum Algorithms from Foundations to Applications”, from the 2018 call in panel PE6 (computer science and informatics). The ERC funding was €1,859,312 and his Bristol profile dates the project from 1 May 2019 to 30 April 2024. The ERC’s summary set three goals: new quantum algorithms for real problems that are hard for classical machines, a formal measure of how far quantum algorithms can outperform classical ones, and new algorithms for open questions in physics such as the properties of new materials.",
        "In 2017 he received the Whitehead Prize of the London Mathematical Society, which the ERC’s 2019 biography lists alongside his fellowship. A prize from a mathematical society for work on quantum algorithms is a reminder that the field sits as much in mathematics and computer science as in physics: his results are theorems about how many steps a computation needs, not measurements in a laboratory.",
        "He has also done the service work that keeps a research field running. His homepage lists a term on the QIP steering committee from 2016 to 2018 and membership of the programme committee for ITCS 2018, a theoretical computer science conference. He was a founding editor of the journal Quantum, an open-access journal run by researchers, and his homepage says he served as an editor until 2019.",
      ],
    },
    {
      heading: "What counts as a quantum speedup",
      paras: [
        "The strongest kind is a superpolynomial or exponential speedup over the best known classical algorithm. Shor’s factoring algorithm is the standard example: it runs in time polynomial in the number of digits, while the best known classical methods take time that grows faster than any polynomial. Note the word “known”: nobody has proved that classical factoring must be slow.",
        "A second kind is a polynomial speedup that can be proved, usually in a query model. Grover’s algorithm finds a marked item among N using about √N queries to a black box, and it is proved that any classical method needs about N queries. The gap is only quadratic, but it is unconditional, and it applies to a huge range of search problems. Montanaro’s Monte Carlo and backtracking results belong to this family: they take a classical method that is widely used and show that a quantum computer can run a quadratically cheaper version of it.",
        "The third ingredient is resource counting. A query model counts calls to an oracle, not total gates, so a query speedup only turns into a time speedup if the oracle can be built efficiently as a quantum circuit. Constants and logarithmic factors also matter in practice: a quadratic speedup on a machine whose gates are a million times slower than a laptop’s only wins on very large problems. Montanaro’s overview, his property testing survey and his supremacy review with Harrow all keep these distinctions visible. The table below lines up the speedup types for the algorithms that appear in this profile.",
      ],
      table: {
        caption: "Kinds of quantum speedup for algorithms discussed in this profile (scaling only; constants ignored)",
        head: ["Task", "Classical cost", "Quantum cost", "Kind of speedup"],
        rows: [
          ["Unstructured search among N items (Grover)", "about N queries", "about √N queries", "Quadratic, proved in the query model"],
          ["Estimating a mean to accuracy ε, variance at most 1 (Montanaro 2015)", "about 1/ε² samples", "about 1/ε uses, up to log factors", "Near-quadratic over the best possible classical method"],
          ["Backtracking search, tree of T nodes, n variables (Montanaro 2015)", "about T tests", "O(√T · n^(3/2) · log n) tests", "Near-quadratic in tree size"],
          ["Factoring an n-digit integer (Shor)", "faster than polynomial growth, best known method", "polynomial in n", "Superpolynomial over best known classical method"],
        ],
      },
    },
    {
      heading: "Quantum algorithms: an overview (2015)",
      paras: [
        "In November 2015 Montanaro posted a short survey with a plain title, “Quantum algorithms: an overview”. It was published by npj Quantum Information (DOI 10.1038/npjqi.2015.23), and it set out to answer, in a few pages, the question every newcomer asks: what is a quantum computer actually good for?",
        "The paper groups the main applications into four areas: cryptography, search and optimisation, simulation of quantum systems, and solving large systems of linear equations. Instead of deriving each algorithm, it describes what each family does, what speedup it gives and under which assumptions. It also pointed to applications that might be possible on near-term devices, the direction his own career took four years later.",
        "The value of such a survey is in its honesty about scope. Cryptography, through Shor’s algorithm, has the most dramatic known speedup but needs a large fault-tolerant machine. Search and optimisation are everywhere, but the proven speedups are mostly quadratic. Simulation of quantum systems, the task Feynman proposed in 1981, is where exponential advantages seem most natural, because the classical cost of tracking a quantum state grows exponentially with system size. Linear-equation solvers can be exponentially faster in a narrow sense, but only when the input can be loaded and the output read out efficiently, conditions that rule out many naïve applications.",
      ],
    },
    {
      heading: "Speeding up Monte Carlo estimation",
      paras: [
        "Monte Carlo methods estimate an average by sampling. To find the expected payout of a random process, you run it many times and take the mean. The statistical error falls as σ/√N, where σ is the standard deviation and N the number of samples. One more decimal digit of accuracy costs a hundred times as many samples.",
        "Montanaro’s April 2015 paper “Quantum speedup of Monte Carlo methods”, later published by the Royal Society (DOI 10.1098/rspa.2015.0301), showed that a quantum computer can do almost quadratically better in a very general setting. Suppose the sampling process is itself an algorithm, randomised or quantum, whose output has bounded variance. Then a quantum algorithm can estimate its expected output with a number of runs that scales roughly as 1/ε instead of 1/ε², up to logarithmic factors. The abstract describes this as a near-quadratic speedup over the best possible classical algorithm, not just the best known one.",
        "The tool underneath is amplitude estimation, a relative of Grover search and phase estimation. If a quantum circuit prepares a state in which the answer is encoded in the amplitude of a marked outcome, amplitude estimation reads that amplitude to accuracy ε with about 1/ε uses of the circuit. Montanaro’s contribution was to handle outputs that are not just 0 or 1 but arbitrary values with bounded variance, which is what real Monte Carlo problems look like. He then combined the method with quantum walks to speed up the classical multi-stage Markov chain methods used to compute partition functions, and showed that the same tool estimates the total variation distance between probability distributions.",
        "The limits are as important as the result. The speedup requires that the random process be run coherently inside a quantum computer, without measuring along the way, which in practice means a fault-tolerant machine. It is quadratic, so the crossover point depends heavily on how fast quantum gates are compared with classical operations. And the estimate needs the variance bound to be known in advance. The worked example shows the size of the gain on paper.",
      ],
      worked: {
        title: "How many runs to estimate a mean to three decimal places?",
        steps: [
          "Take a random process whose output has standard deviation σ = 1, and ask for the mean to accuracy ε = 0.001.",
          "Classically the standard error after N samples is σ/√N. Setting σ/√N = 0.001 gives √N = 1,000, so N = 1,000,000 samples.",
          "Quantum amplitude-estimation methods need about σ/ε uses of the sampling circuit: 1/0.001 = 1,000 uses, before logarithmic factors.",
          "For illustration, suppose the logarithmic overhead is a factor of log₂(1/ε) = log₂(1,000) ≈ 9.97. The quantum count is then about 1,000 × 9.97 ≈ 10,000 uses.",
          "The ratio is 1,000,000 / 10,000 = 100, and it widens as the required accuracy increases.",
          "Caveat: each quantum use is a full coherent run of the process on error-corrected hardware, which will be far slower than one classical sample for the foreseeable future, so the real crossover point is much further out than these counts suggest.",
        ],
      },
    },
    {
      heading: "Backtracking search and quantum walks on trees",
      paras: [
        "Many hard problems, such as scheduling, puzzles and checking logic circuits, can be written as constraint satisfaction problems: assign values to n variables so that every constraint holds. The workhorse method for these is backtracking. You assign variables one at a time, and whenever a partial assignment already breaks a constraint, you abandon that branch and back up. The set of partial assignments you test forms a tree, and the running time is roughly the number of nodes T in that tree. The DPLL algorithm, the ancestor of the SAT solvers used in industry, is a backtracking method of this kind.",
        "Montanaro’s September 2015 paper “Quantum walk speedup of backtracking algorithms” showed that a quantum computer can explore the same tree with far fewer tests. Given a classical backtracking algorithm whose tree has T vertices, his bounded-error quantum algorithm decides whether a solution exists, and finds one, using O(√T · n^(3/2) · log n) tests of partial solutions. It does not need to know the tree’s shape in advance. It uses a quantum walk on the tree, based on a method due to Aleksandrs Belovs, which can detect whether a marked vertex exists in time related to the square root of the tree size.",
        "This matters because backtracking trees are wildly irregular. Grover search over all 2ⁿ assignments would give √(2ⁿ), but a good classical backtracking algorithm may prune so aggressively that T is far smaller than 2ⁿ. A result that only beat brute force would be useless against such pruning. Montanaro’s result beats the classical algorithm on its own terms: whatever pruning it achieves, the quantum version gets roughly the square root of it. The abstract also notes that for some input distributions the expected runtime can drop exponentially, and that the method applies to DPLL.",
        "The same caution applies as for Monte Carlo. The speedup is near-quadratic, not exponential in the worst case, the factor n^(3/2) log n is not free, and the walk needs the constraint checks to be implemented as reversible quantum circuits. The example below shows where the bound starts to pay off.",
      ],
      worked: {
        title: "When does √T · n^(3/2) · log n beat T?",
        steps: [
          "Take a problem with n = 40 variables whose classical backtracking tree has T = 2⁴⁰ ≈ 1.10 × 10¹² nodes.",
          "√T = 2²⁰ = 1,048,576. n^(3/2) = 40 × √40 ≈ 40 × 6.325 ≈ 253.0. Taking the logarithm base 2 for illustration, log₂ 40 ≈ 5.32.",
          "Quantum tests ≈ 1,048,576 × 253.0 × 5.32 ≈ 1.41 × 10⁹, ignoring the constant hidden in the O notation.",
          "Ratio: 1.10 × 10¹² / 1.41 × 10⁹ ≈ 780 times fewer tests.",
          "Crossover: the quantum count is smaller when √T > n^(3/2) log₂ n ≈ 1,346, that is when T exceeds about 1,346² ≈ 1.8 × 10⁶ nodes. For small trees the polynomial overhead dominates and classical backtracking is cheaper.",
        ],
      },
    },
    {
      heading: "Property testing with Ronald de Wolf",
      paras: [
        "In October 2013 Montanaro and Ronald de Wolf posted “A Survey of Quantum Property Testing”, which they revised several times until 2018. Property testing asks a weaker question than full learning. Instead of working out exactly what a huge object is, you want to tell quickly whether it has some property or is far from having it. A classical example: is a long list of numbers sorted, or would you need to change many entries to sort it? You can often answer with a handful of random spot checks instead of reading the whole list.",
        "The survey sorts quantum property testing into three cases. In the first, a quantum algorithm tests a classical object, such as a Boolean function, and the authors note that the quantum tester is sometimes exponentially more efficient than any classical one. In the second, a classical procedure tests a quantum object: you want to check that a quantum state or operation behaves as intended using only classical inputs and outputs, which is the question behind certifying a quantum device. In the third, a quantum procedure tests a quantum object, for example whether two states are equal, whether a state is entangled or separable, or whether two operations commute.",
        "A simple instance of the third case is the swap test for equality of two pure states. You put a control qubit in superposition, swap the two states conditionally and interfere. The control qubit reads 0 with probability (1 + |⟨ψ|φ⟩|²)/2, so identical states always give 0, while orthogonal states give 0 only half the time. Repeating the test a few dozen times separates the two cases with high confidence. The second and third cases are what an experimental group needs when it claims a device produced the intended state.",
      ],
    },
    {
      heading: "Quantum supremacy, reviewed with Aram Harrow",
      paras: [
        "In September 2017, two years before Google’s Sycamore experiment, Nature published “Quantum computational supremacy” by Aram Harrow and Ashley Montanaro in a Nature Insight collection on quantum software. The arXiv version, posted by Harrow in September 2018, is 15 pages. The review addressed the milestone at which a quantum device performs some task that no classical computer can feasibly match, whether or not the task is useful.",
        "Their summary made two points that are easy to lose in press coverage. First, reaching this milestone is easier than building a full-scale quantum computer, because you can choose a task tailored to what a small, noisy device does naturally. The leading proposals of the time were sampling problems: run a random-looking circuit or optical network and sample from its output distribution. Second, the milestone raises new theoretical questions, because you have to argue that the classical simulation is genuinely hard and compare quantum and classical machines fairly.",
        "Why sampling? For a random circuit on 50 or so qubits, computing the probability of any one output string exactly seems to require tracking an exponentially large state. Complexity theory gives evidence, though not proof, that even approximate sampling is classically hard. The weak spot is that this evidence is about worst cases or idealised noise, while real devices are noisy and classical simulation algorithms keep improving. Later classical simulation work has challenged parts of some supremacy claims, which is the kind of moving target the review warned about.",
        "Verification is the other problem. If no classical computer can reproduce the output, how do you check that the device worked? Proposals use statistical tests on smaller instances or on samples whose probabilities can still be computed. This links back to his property testing survey, which asked how to test quantum objects with limited access.",
      ],
    },
    {
      heading: "Why the Fermi-Hubbard model is a target",
      paras: [
        "After 2019 most of Montanaro’s research focused on one physics problem: the Fermi-Hubbard model. It describes electrons on a lattice of sites. An electron can hop to a neighbouring site, with an energy scale t, and two electrons on the same site, one spin up and one spin down, pay an energy cost U for sitting together. Those two terms compete. Hopping spreads electrons out and makes the system a metal, while the repulsion U pushes them apart and, at half filling, can lock them in place to form a Mott insulator.",
        "The model is about the simplest one that captures strongly correlated electrons, and it is widely thought to hold clues to high-temperature superconductivity in copper-oxide materials. Despite its simple definition, its two-dimensional phase diagram is not fully settled, because exact classical methods run out of memory and approximate methods disagree in some regimes. That makes it a natural benchmark for quantum simulation.",
        "On a quantum computer each site needs two qubits, one for each spin, with the qubit value recording whether that orbital is occupied. A mapping such as the Jordan–Wigner transformation turns the fermion hopping terms into qubit gates, with extra care to keep track of the sign changes that fermions require. The qubit count grows only linearly with lattice size, while the classical description grows exponentially. The worked example makes that difference concrete.",
      ],
      worked: {
        title: "Counting the states of a Hubbard lattice",
        steps: [
          "A 1×8 chain has 8 sites. With two qubits per site that is 16 qubits, and the full state space has 2¹⁶ = 65,536 basis states.",
          "At half filling there are 4 spin-up and 4 spin-down electrons. The number of ways to place them is C(8,4) × C(8,4) = 70 × 70 = 4,900 basis states, easily handled by a laptop.",
          "A 5×5 lattice has 25 sites and needs 50 qubits. The full space has 2⁵⁰ ≈ 1.13 × 10¹⁵ states. Stored as complex numbers of 16 bytes each, one state vector needs about 1.8 × 10¹⁶ bytes, roughly 18 petabytes.",
          "Fixing 12 spin-up and 13 spin-down electrons reduces this to C(25,12) × C(25,13) = 5,200,300 × 5,200,300 ≈ 2.70 × 10¹³ states, still about 430 terabytes per vector, beyond exact diagonalisation, while the quantum register needs only 50 qubits.",
        ],
      },
    },
    {
      heading: "Strategies for near-term Hubbard simulation",
      paras: [
        "In December 2019 Chris Cade, Lana Mineh, Ashley Montanaro and Stasja Stanisic posted “Strategies for solving the Fermi-Hubbard model on near-term quantum computers”. It was published in Physical Review B in 2020 (DOI 10.1103/PhysRevB.102.235122) and selected as an Editors’ Suggestion.",
        "The method is the variational quantum eigensolver. A short parameterised circuit prepares a trial state, the quantum computer measures its energy, and a classical optimiser adjusts the parameters to push the energy down. The team used a Hamiltonian variational ansatz, in which each layer applies hopping and interaction terms of the Hubbard model itself with adjustable angles, so the circuit respects the model’s structure and needs few parameters. They also worked on efficient ways to measure the energy and on circuit layouts that fit nearest-neighbour hardware.",
        "They ran extensive classical simulations of their method on lattices of up to 12 sites. From those results they projected that optimising over circuits with a gate depth below about a thousand might be enough to reach Hubbard instances beyond classical exact diagonalisation, a depth the abstract calls substantially lower than previous work. The Bristol and Phasecraft press release described this as roughly a tenfold improvement on earlier research. Montanaro was quoted there saying that “we may still be several years from having the right software and hardware to solve meaningful problems”.",
        "It is worth being exact about what this showed. The depth estimate is an extrapolation from small simulations, not a demonstration. Variational methods have no general guarantee of finding the ground state, optimisers can stall, and noise grows with depth. The paper’s contribution was to shrink the predicted hardware requirement and to give experimental groups a concrete recipe, which the next study put to the test.",
      ],
    },
    {
      heading: "Sixteen qubits on Google’s Rainbow processor",
      paras: [
        "On 11 October 2022 Nature Communications published “Observing ground-state properties of the Fermi-Hubbard model using a scalable algorithm on a quantum computer”. The authors were Stasja Stanisic, Jan Lukas Bosse, Filippo Maria Gambetta, Raul Santos and Ashley Montanaro from Phasecraft and Bristol, with Wojciech Mruczkiewicz, Thomas O’Brien and Eric Ostby from Google Quantum AI. They ran the variational method on Google’s Rainbow superconducting processor, a Sycamore-architecture chip with 23 usable qubits, using 16 of them.",
        "They studied 1×8 and 2×4 lattices at a range of fillings, with a 1×4 chain for comparison, using an efficient form of the Hamiltonian variational ansatz with three parameters per layer in one dimension and four in two. Raw hardware results were far too noisy, so most of the work went into error mitigation. The team picked the best qubits, inserted echo pulses between gate layers, discarded runs with the wrong particle number, averaged over symmetries and trained a correction for coherent errors on classically simulable circuits. Postselection kept only 7 to 29 per cent of runs. Combined, these steps reduced the error by about a factor of 46 at half filling.",
        "With mitigation, the measured energies agreed well with the best value one ansatz layer can reach. On the 1×8 chain the data showed signs of the metal-insulator transition, with a Mott gap at half filling and charge correlations decaying fastest there. They also saw Friedel oscillations in the charge density and antiferromagnetic spin correlations, stronger in the 2×4 lattice than in the chain.",
        "The paper is just as clear about what it did not achieve. A single layer reached a fidelity of only about 0.77 with the true ground state of the 1×8 chain at half filling. The transition was not clear in the 2×4 lattice. Wigner oscillations were only partly visible, which the authors took as a sign that a deeper ansatz is needed for strong interactions. And 16-qubit Hubbard systems are easy for classical computers. The experiment showed the method could run and produce physically meaningful observables on real hardware, not that it beat classical simulation.",
      ],
      table: {
        caption: "Circuit sizes in the 2022 Rainbow experiment (one ansatz layer, near half filling; values from the paper)",
        head: ["Lattice", "Qubits", "Parameters per layer", "Max two-qubit depth", "Max two-qubit gates"],
        rows: [
          ["1×8", "16", "3", "26", "140"],
          ["2×4", "16", "4", "32", "176"],
        ],
      },
    },
    {
      heading: "Phasecraft: from spinout to company",
      paras: [
        "Phasecraft was set up in 2019 by Montanaro with Toby Cubitt and John Morton, both of University College London. According to Bristol’s case study, Morton already had experience of founding quantum start-ups, and the company began in the university’s Quantum Technology Innovation Centre. Pre-seed funding arrived early in 2019. A 2020 press release called Montanaro the company’s research lead. By 2025 Bristol was describing him as its chief executive, while he remained Professor of Quantum Computation. His homepage now says he spends most of his time at Phasecraft.",
        "The company’s link with the university stayed close. Bristol’s research profile lists an EPSRC Prosperity Partnership in quantum software for modelling and simulation, running from 2019 to 2023, and an EPSRC studentship for Jan Lukas Bosse, who later co-authored the Rainbow experiment. The case study says Phasecraft has funded several Bristol doctoral students based in its office, and quotes Montanaro: “Having students embedded in Phasecraft is fantastic, they are excellent researchers”.",
        "The funding history, as reported by the university and in company press releases, is set out below. In the 2025 announcement Phasecraft named Google Quantum AI, IBM, Quantinuum and QuEra as hardware partners, and Johnson Matthey, Oxford PV, the UK’s National Energy System Operator and BT as users of its work. It described its materials-simulation methods as “millions of times more efficient”, and Montanaro was quoted as saying “We’re actively creating quantum advantage at Phasecraft.” These are company claims made in a funding announcement. The release itself gives no independent benchmark for them.",
        "The case study puts staff numbers at about 36, with offices in Bristol, London and, since 2024, Washington DC. The 2025 release says the Washington office, focused on quantum research and development, is led by Steve Flammia.",
      ],
      table: {
        caption: "Phasecraft funding rounds as reported by the University of Bristol and company press releases",
        head: ["Year", "Round", "Amount reported", "Lead or note"],
        rows: [
          ["2019", "Pre-seed", "£750,000", "Led by UCL Technology Fund"],
          ["2020", "Seed", "£3.7 million", "Led by LocalGlobe; described as a UK record for a quantum seed round"],
          ["2023", "Series A", "more than £13 million", "Reported in Bristol case study"],
          ["2025", "Series B", "$34 million", "Co-led by Plural, Playground Global and Novo Holdings’ Quantum Fund"],
          ["2025", "Total to date", "more than $50 million", "Company figure, including grants"],
        ],
      },
    },
    {
      heading: "What the work has not shown, and where it stands",
      paras: [
        "It helps to separate two kinds of result in Montanaro’s record. The first is theorems: the Monte Carlo and backtracking speedups are proofs about query counts, and they hold whatever happens to hardware. Their weakness is practical. Both need coherent execution on error-corrected machines, both give near-quadratic rather than exponential gains in the general case, and quadratic gains are easily eaten by the slowness of quantum gates. As of December 2026 no fault-tolerant machine large enough to run them on useful problem sizes has been reported in the sources we checked.",
        "The second is the near-term programme built around the Fermi-Hubbard model. Its published experiments so far are on lattices small enough to check classically, and the 2022 paper reports a modest ground-state fidelity. Claims of present-day quantum advantage come from Phasecraft’s own funding announcements, and readers should treat them as company claims until independent benchmarks appear. The scientific record does show steady reductions in the circuit depth and error that such simulations need.",
        "His academic work continues alongside the company. His Bristol profile lists a STOC 2024 paper with Changpeng Shao on the quantum and classical query complexities of functions of matrices, a 2024 npj Quantum Information paper on detecting quantum phase transitions from the traps that variational algorithms fall into, and a 2025 Communications in Mathematical Physics paper on testing quantum satisfiability. The last of these returns to the property testing theme from 2013.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Quantum speedup of Monte Carlo methods",
      year: "2015",
      description:
        "Showed that a quantum computer can estimate the mean output of any randomised or quantum process with bounded variance using roughly 1/ε runs instead of the classical 1/ε², up to logarithmic factors. The abstract calls this a near-quadratic speedup over the best possible classical algorithm. Combined with quantum walks, the method speeds up classical multi-stage Markov chain algorithms for partition functions and estimates total variation distance between distributions.",
    },
    {
      title: "Quantum walk speedup of backtracking",
      year: "2015",
      description:
        "Gave a quantum algorithm that runs any classical backtracking search with a tree of T nodes on n variables using O(√T · n^(3/2) · log n) tests, without knowing the tree’s shape in advance. It uses Belovs’ quantum walk to detect solutions in the tree, applies to the DPLL algorithm behind many SAT solvers, and for some input distributions reduces expected runtime exponentially.",
    },
    {
      title: "Quantum algorithms: an overview",
      year: "2015",
      description:
        "A short survey, published in npj Quantum Information, that groups the known quantum algorithms into cryptography, search and optimisation, simulation of quantum systems, and linear equations. It explains what each family does and what speedup it offers, and points to near-term applications. It works as a compact first reference for researchers and students who want a map of the field without the full derivations.",
    },
    {
      title: "Survey of quantum property testing (with Ronald de Wolf)",
      year: "2013",
      description:
        "Organised quantum property testing into three cases: quantum testers for classical objects, where exponential savings are sometimes possible; classical testers for quantum objects, which underpin device certification; and quantum testers for quantum objects, such as equality, separability and commutation tests. The survey linked these to wider quantum information theory and listed open problems, and it was revised until 2018.",
    },
    {
      title: "Review of quantum computational supremacy (with Aram Harrow)",
      year: "2017",
      description:
        "A Nature review in the Insight collection on quantum software that surveyed proposals for demonstrating a quantum computation no classical computer can feasibly match. It stressed that this milestone is easier than building a full quantum computer, and that it raises hard questions about fair comparison with classical methods and about verifying results that cannot be reproduced classically.",
    },
    {
      title: "Near-term Fermi-Hubbard simulation",
      year: "2019–2022",
      description:
        "With Bristol and Phasecraft colleagues, designed variational circuits and measurement schemes for the Fermi-Hubbard model, projecting in 2019 that depth under about a thousand gates might reach instances beyond exact diagonalisation. In 2022, with Google Quantum AI, the team ran 16-qubit versions on the Rainbow processor and, after heavy error mitigation, observed signatures of a metal-insulator transition and spin correlations.",
    },
  ],
  honors: [
    { year: "2014", name: "EPSRC Early Career Fellowship (2014–2019), project “New insights in quantum algorithms and complexity”" },
    { year: "2017", name: "Whitehead Prize, London Mathematical Society" },
    { year: "2019", name: "ERC Consolidator Grant, project QAFA (Quantum Algorithms from Foundations to Applications), 2019–2024" },
  ],
  publications: [
    { title: "A Survey of Quantum Property Testing (with Ronald de Wolf)", year: "2013", venue: "arXiv:1310.2035", url: "https://arxiv.org/abs/1310.2035" },
    { title: "Quantum speedup of Monte Carlo methods", year: "2015", venue: "Proceedings of the Royal Society A (DOI 10.1098/rspa.2015.0301)", url: "https://arxiv.org/abs/1504.06987" },
    { title: "Quantum walk speedup of backtracking algorithms", year: "2015", venue: "arXiv:1509.02374", url: "https://arxiv.org/abs/1509.02374" },
    { title: "Quantum algorithms: an overview", year: "2015", venue: "npj Quantum Information (DOI 10.1038/npjqi.2015.23)", url: "https://arxiv.org/abs/1511.04206" },
    { title: "Quantum computational supremacy (with Aram Harrow)", year: "2017", venue: "Nature 549, 203–209", url: "https://arxiv.org/abs/1809.07442v1" },
    { title: "Strategies for solving the Fermi-Hubbard model on near-term quantum computers (with Cade, Mineh, Stanisic)", year: "2019", venue: "Physical Review B (DOI 10.1103/PhysRevB.102.235122)", url: "https://arxiv.org/abs/1912.06007v1" },
    { title: "Observing ground-state properties of the Fermi-Hubbard model using a scalable algorithm on a quantum computer (Stanisic et al.)", year: "2022", venue: "Nature Communications", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9553922" },
  ],
  legacy: [
    "Montanaro’s theoretical results give quantum computing a set of near-quadratic speedups for methods that classical computing already relies on every day: Monte Carlo sampling and backtracking search. Neither result promises miracles, but both apply in very general settings, and both are stated against the best classical algorithm rather than a straw man. They are now standard examples of what a quantum computer could do once fault tolerance arrives.",
    "His surveys did as much as his theorems to shape the field’s vocabulary. The 2015 overview, the property testing survey with Ronald de Wolf and the supremacy review with Aram Harrow are accessible entry points to these topics, and each keeps the distinction between proven, conjectured and hoped-for speedups visible.",
    "Through Phasecraft he moved from proving speedups to trying to deliver one on early hardware. The Fermi-Hubbard work with Google Quantum AI showed that careful circuit design and error mitigation can extract physically meaningful signals from a 16-qubit noisy device. Whether that line of work reaches problems beyond classical reach is still open, and the strongest statements on that point so far come from the company itself.",
  ],
  misconceptions: [
    {
      myth: "Montanaro’s Monte Carlo algorithm gives an exponential speedup for simulations in finance and physics.",
      fact: "The speedup is near-quadratic: roughly 1/ε runs instead of 1/ε² to reach accuracy ε. That is a large saving for high accuracy, but it is not exponential, and it needs a fault-tolerant quantum computer that runs the whole sampling process coherently.",
    },
    {
      myth: "The quantum backtracking algorithm only beats brute-force search.",
      fact: "It beats the classical backtracking algorithm itself. If a clever classical method prunes its search tree to T nodes, the quantum version needs about √T tests, multiplied by a polynomial factor in the number of variables, so it keeps the advantage of good pruning.",
    },
    {
      myth: "The 2022 Fermi-Hubbard experiment on Google’s hardware showed quantum advantage.",
      fact: "It used 16 qubits on lattices that classical computers solve easily. Its aim was to show that a scalable variational method, with heavy error mitigation, could produce meaningful physics on real hardware. The paper reports a ground-state fidelity of about 0.77 for the 1×8 chain with one layer.",
    },
  ],
  faq: [
    {
      q: "Who is Ashley Montanaro?",
      a: "He is Professor of Quantum Computation in the School of Mathematics at the University of Bristol and a co-founder and chief executive of the quantum software company Phasecraft. His research covers quantum algorithms and computational complexity, including query and communication complexity. He completed his doctorate at Bristol under Richard Jozsa and was a postdoctoral fellow at Cambridge before returning to Bristol. He received the London Mathematical Society’s Whitehead Prize in 2017.",
    },
    {
      q: "What is he best known for in quantum algorithms?",
      a: "Three 2015 papers stand out. One shows a near-quadratic quantum speedup for Monte Carlo estimation in a very general setting. Another uses quantum walks to speed up backtracking search, including the DPLL method behind many SAT solvers. The third, “Quantum algorithms: an overview”, is a short map of what quantum computers are known to be good for. He also co-wrote a 2017 Nature review of quantum supremacy with Aram Harrow.",
    },
    {
      q: "How does the quantum Monte Carlo speedup work, in simple terms?",
      a: "Classical Monte Carlo estimates an average by sampling, and its error shrinks only as one over the square root of the number of samples. A quantum computer can run the sampling process in superposition and use amplitude estimation, a relative of Grover’s algorithm, to read off the average. The error then shrinks roughly as one over the number of runs, up to logarithmic factors. So for an answer correct to three decimal places, about a million classical samples become a few thousand to ten thousand quantum runs.",
    },
    {
      q: "What is the Fermi-Hubbard model and why does Phasecraft care about it?",
      a: "It is a model of electrons hopping between lattice sites and repelling each other when two share a site. It captures strongly correlated materials and is linked to high-temperature superconductivity, yet its two-dimensional behaviour is still debated because classical methods struggle at large sizes. Each site needs only two qubits, so the quantum resources grow slowly while the classical state space grows exponentially. That makes it a natural first target for showing that quantum simulation can tell us something new.",
    },
    {
      q: "What did the 2022 Google Rainbow experiment achieve?",
      a: "A Phasecraft and Google Quantum AI team, including Montanaro, used 16 qubits of Google’s Rainbow processor to prepare approximate ground states of 1×8 and 2×4 Hubbard lattices. After error mitigation that reduced errors by about 46 times, they saw a Mott gap and charge correlations consistent with a metal-insulator transition in the chain, Friedel oscillations and antiferromagnetic spin correlations. The systems were small enough to check classically, so the result was a demonstration of method, not of advantage.",
    },
    {
      q: "Has Phasecraft demonstrated quantum advantage?",
      a: "The company says so. In its September 2025 funding announcement Montanaro was quoted saying “We’re actively creating quantum advantage at Phasecraft,” and the company described its materials-simulation methods as millions of times more efficient. These are company claims in a press release. The peer-reviewed experiment we checked, published in 2022, used lattices that classical computers handle easily. Readers should look for independent benchmarks before treating advantage claims as settled.",
    },
    {
      q: "Who founded Phasecraft and how has it been funded?",
      a: "Phasecraft was founded in 2019 by Ashley Montanaro of Bristol with Toby Cubitt and John Morton of UCL. Reported rounds include a £750,000 pre-seed round, a £3.7 million seed round led by LocalGlobe, a Series A of more than £13 million in 2023 and a $34 million Series B announced on 2 September 2025. The company says total funding, including grants, exceeds $50 million.",
    },
    {
      q: "What is quantum property testing?",
      a: "Property testing asks whether a large object has some property or is far from having it, using a few probes instead of reading the whole object. In Montanaro’s 2013 survey with Ronald de Wolf, the tester, the object or both may be quantum. Examples include checking whether two quantum states are equal with the swap test, or checking from classical data whether a device performs the operation it should.",
    },
  ],
  famousQuote: {
    text: "Ten years ago researchers were still very sceptical about the realisation of a large-scale quantum computer.",
    source: "Quoted in “The power of Quantum Computing”, European Research Council science story, 4 November 2019",
  },
  related: [
    { label: "Phasecraft", href: "/companies/phasecraft" },
    { label: "Hubbard model", href: "/dictionary/hubbard-model" },
    { label: "Quantum speedup", href: "/dictionary/quantum-speedup" },
    { label: "Kinds of quantum speedup", href: "/learn/kinds-of-quantum-speedup" },
    { label: "Quantum Monte Carlo integration", href: "/algorithms/quantum-monte-carlo-integration" },
    { label: "Quantum amplitude estimation", href: "/algorithms/quantum-amplitude-estimation" },
    { label: "Variational quantum eigensolver", href: "/algorithms/vqe" },
    { label: "Quantum supremacy", href: "/dictionary/quantum-supremacy" },
    { label: "NISQ", href: "/dictionary/nisq" },
    { label: "Quantum walk", href: "/dictionary/quantum-walk" },
  ],
  relatedPeople: ["richard-jozsa", "aram-harrow", "ronald-de-wolf", "andrew-childs", "lov-grover", "john-preskill"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Ashley Montanaro’s homepage, University of Bristol School of Mathematics",
      url: "https://people.maths.bris.ac.uk/~csxam/",
      note: "Current title (Professor of Quantum Computation), co-founder of Phasecraft where he spends most of his time, research interests, QIP steering committee 2016–2018, ITCS 2018 programme committee, editor of Quantum until 2019.",
    },
    {
      title: "Professor Ashley Montanaro, University of Bristol research profile",
      url: "https://www.bristol.ac.uk/people/person/Ashley-Montanaro-a7393229-2707-4d1d-855a-f516097d0c1d/",
      note: "Title and department, ERC QAFA dates (1 May 2019 to 30 April 2024), EPSRC Prosperity Partnership and Bosse studentship, supervised theses, and recent publications (STOC 2024 with Changpeng Shao, npj QI 2024, CMP 2025).",
    },
    {
      title: "Dr Montanaro awarded an EPSRC Fellowship in quantum computing (University of Bristol news, 20 May 2014)",
      url: "https://www.bristol.ac.uk/news/2014/may/epsrc-fellowship-.html",
      note: "Date, his post as Lecturer in the Department of Computer Science, the £1 million project title and aims, and named collaborators at MIT, UTS and Bristol’s Centre for Quantum Photonics.",
    },
    {
      title: "The power of Quantum Computing (European Research Council science story, 4 November 2019)",
      url: "https://erc.europa.eu/projects-statistics/science-stories/power-quantum-computing",
      note: "QAFA project aims and ERC funding of €1,859,312; biography: Bristol PhD under Richard Jozsa, Cambridge postdoc, Reader at Bristol, EPSRC fellowship 2014–2019, Whitehead Prize 2017, founding editor of Quantum. Source of the quote used.",
    },
    {
      title: "About the Authors, Theory of Computing Graduate Surveys 7",
      url: "https://toc.cs.uchicago.edu/articles/gs007/about.html",
      note: "Author note stating that he graduated from Bristol in 2008 under Richard Jozsa and was then a Lecturer at Bristol.",
    },
    {
      title: "A Survey of Quantum Property Testing (arXiv:1310.2035)",
      url: "https://arxiv.org/abs/1310.2035",
      note: "Authors Montanaro and de Wolf, first submission 8 October 2013 with revisions to March 2018, and the three-part structure of the survey.",
    },
    {
      title: "Quantum speedup of Monte Carlo methods (arXiv:1504.06987)",
      url: "https://arxiv.org/abs/1504.06987",
      note: "Submission date 27 April 2015, DOI 10.1098/rspa.2015.0301, and the abstract’s claims: near-quadratic speedup, bounded-variance setting, partition functions and total variation distance.",
    },
    {
      title: "Quantum walk speedup of backtracking algorithms (arXiv:1509.02374)",
      url: "https://arxiv.org/abs/1509.02374",
      note: "Submission date 8 September 2015, the O(√T n^(3/2) log n) bound, use of Belovs’ quantum walk, application to DPLL and the exponential gain for some input distributions.",
    },
    {
      title: "Quantum algorithms: an overview (arXiv:1511.04206)",
      url: "https://arxiv.org/abs/1511.04206",
      note: "Submission date 13 November 2015, DOI 10.1038/npjqi.2015.23, and the four application areas the survey covers.",
    },
    {
      title: "Quantum Computational Supremacy (arXiv:1809.07442v1)",
      url: "https://arxiv.org/abs/1809.07442v1",
      note: "Authors Aram W. Harrow and Ashley Montanaro, Nature 549, 203–209 (14 September 2017), the Nature Insight collection on quantum software, and the abstract’s main points.",
    },
    {
      title: "Strategies for solving the Fermi-Hubbard model on near-term quantum computers (arXiv:1912.06007v1)",
      url: "https://arxiv.org/abs/1912.06007v1",
      note: "Authors, submission date 12 December 2019, Physical Review B DOI, simulations up to 12 sites and the projected gate depth under a thousand.",
    },
    {
      title: "Observing ground-state properties of the Fermi-Hubbard model using a scalable algorithm on a quantum computer (PubMed Central)",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9553922",
      note: "Authors and affiliations, publication date 11 October 2022, Rainbow processor and 16 qubits, gate counts, error-mitigation steps, the 46-fold error reduction, fidelity of about 0.77 and observed physics.",
    },
    {
      title: "Phasecraft Fermi-Hubbard and seed funding press release (EurekAlert, University of Bristol, December 2020)",
      url: "https://www.eurekalert.org/pub_releases/2020-12/uob-brp120920.php",
      note: "Physical Review B Editors’ Suggestion, the roughly tenfold improvement claim, Montanaro’s quoted words, the £3.7 million seed round and earlier £750,000 pre-seed round.",
    },
    {
      title: "Phasecraft case study, University of Bristol School of Mathematics",
      url: "https://www.bristol.ac.uk/maths/working-in-partnership/case-studies/phasecraft/",
      note: "Founding in 2019 by Montanaro, Morton and Cubitt, his role as CEO, Series A of over £13 million in 2023, offices, staff of about 36, partnership with Bristol and quoted remarks.",
    },
    {
      title: "Quantum computing a step closer to solving real-world challenges thanks to $34 million funding (University of Bristol news, 2 September 2025)",
      url: "https://www.bristol.ac.uk/news/2025/september/phasecraft.html",
      note: "Series B of $34 million and its investors, total funding over $50 million, Washington DC office led by Steve Flammia, named partners, and company claims including Montanaro’s quoted statements.",
    },
  ],
};
