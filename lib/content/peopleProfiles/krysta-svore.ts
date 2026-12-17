import type { Person } from "../people";

export const person: Person = {
  slug: "krysta-svore",
  name: "Krysta Svore",
  nationality: "Not given in the sources checked (career based in Redmond and Seattle, Washington, United States)",
  field: "Quantum computer science: quantum software and programming languages, fault-tolerant architecture, resource estimation, logical qubits; earlier, machine learning for web search",
  affiliations: [
    "Microsoft (19 years; led the Quantum Architectures and Computation group, QuArC, at Microsoft Research in Redmond; later Technical Fellow and Vice President of Advanced Quantum Development)",
    "NVIDIA (Vice President of Applied Research for Quantum Computing, as listed by the University of Washington in February 2026)",
    "University of Washington (taught an introductory quantum algorithms course as part of the Northwest Quantum Nexus)",
    "Simons Foundation, Flatiron Institute (member of a Scientific Advisory Board)",
  ],
  era: "modern",
  shortBio:
    "Computer scientist who led Microsoft’s quantum software work, from the LIQUi|> and Q# languages to resource estimation and the 2024 logical-qubit runs with Quantinuum and Atom Computing.",
  whyTheyMatter:
    "Krysta Svore is known for the layers between quantum algorithms and quantum hardware: the languages, compilers, simulators and estimators that turn an algorithm on paper into a list of operations a machine can run, and that say how big the machine must be. Her early paper with David DiVincenzo and Barbara Terhal put a number on the error rate a flat grid of qubits must reach. At Microsoft her group built the LIQUi|> and Q# languages and a resource estimator showing that useful chemistry and factoring need hundreds of thousands to millions of physical qubits. In 2024 her team’s error-correction software ran on trapped-ion and neutral-atom hardware and produced logical qubits that beat their physical ones.",
  life: [
    { year: "2001", event: "Graduates from Princeton University with a B.A. in mathematics, with minors in computer science and French." },
    { year: "2006", event: "On 12 April, posts a threshold paper with David DiVincenzo and Barbara Terhal: at least 1.85 × 10⁻⁵ for a nearest-neighbour grid." },
    { year: "2006", event: "Receives a Ph.D. in computer science from Columbia University with highest distinction, advised by Alfred Aho and Joseph Traub." },
    { year: "2010", event: "Is part of a team that wins the Yahoo! Learning to Rank Challenge, from her machine learning work on web search at Microsoft." },
    { year: "2013", event: "Receives an ACM “Best of 2013” Notable Article award." },
    { year: "2014", event: "On 18 February, posts the LIQUi|> paper with Dave Wecker: a quantum programming language embedded in F#, with simulators." },
    { year: "2016", event: "On 11 May, posts a resource study of nitrogen fixation with Markus Reiher, Nathan Wiebe, Dave Wecker and Matthias Troyer." },
    { year: "2017", event: "Chairs the Quantum Information Processing (QIP) conference hosted by Microsoft Research." },
    { year: "2018", event: "On 1 March, posts the Q# paper as first author, describing a stand-alone quantum programming language with its own type system." },
    { year: "2020", event: "On 14 October, gives a keynote at IEEE Quantum Week (QCE20), listed as general manager of quantum software at Microsoft." },
    { year: "2022", event: "On 14 November, posts “Assessing requirements to scale to practical quantum advantage” with Michael Beverland and colleagues, a layered resource-estimation framework." },
    { year: "2024", event: "On 2 April, the Microsoft and Quantinuum paper on better-than-physical logical qubits appears on arXiv with her as last author." },
    { year: "2024", event: "On 10 September, as Technical Fellow, Advanced Quantum Development, writes the Azure Quantum post reporting 12 entangled logical qubits on Quantinuum’s H2 machine." },
    { year: "2024", event: "On 18 November, the Microsoft and Atom Computing neutral-atom paper, with her among the authors, is posted: 24 logical qubits entangled using 48 atoms." },
    { year: "2026", event: "On 10 February, gives the University of Washington public lecture in quantum science and engineering as Vice President of Applied Research for Quantum Computing at NVIDIA." },
  ],
  story: [
    {
      heading: "Mathematics at Princeton, computer science at Columbia",
      paras: [
        "Svore’s training is in mathematics and computer science rather than physics. Her IEEE Quantum Week biography records a B.A. in mathematics from Princeton University in 2001, with minors in computer science and French. She then moved to Columbia University for a doctorate in computer science, which she completed in 2006 with highest distinction. Both the IEEE biography and her Simons Foundation profile name her two advisors: Alfred Aho, best known for compilers and formal languages, and Joseph Traub, known for the complexity of numerical computation. That pairing foreshadows much of her later work, which sits where quantum algorithms meet the tools used to write, translate and cost them.",
        "Her Simons Foundation profile says she did part of her doctoral work with Isaac Chuang at MIT and John Preskill at Caltech, and the IEEE biography lists her as a visiting graduate researcher at both. She also interned at IBM Research with David DiVincenzo and Barbara Terhal, an internship that produced the fault-tolerance paper described in the next section.",
        "The sources checked for this profile do not give her date or place of birth or her nationality, so this profile leaves those out. They also do not give the exact year she joined Microsoft. The University of Washington’s February 2026 lecture page says she spent 19 years at Microsoft and that she started there developing machine learning methods for web search, before founding the company’s quantum computing software, algorithms and architecture programme.",
        "That machine learning work was successful in its own right. Her IEEE biography records that in 2010 she was on the team that won the Yahoo! Learning to Rank Challenge, a competition on ordering search results, and lists an ACM “Best of 2013” Notable Article award. She kept an interest in the field: her October 2020 IEEE Quantum Week keynote was titled “Quantum Learning: Applying Quantum Ideas to Classical Computing”.",
      ],
    },
    {
      heading: "The 2006 threshold paper: fault tolerance on a flat grid",
      paras: [
        "The threshold theorem says that if every basic operation fails less often than some rate, the threshold, layered error correction can make a long computation as reliable as you like. Early proofs assumed any qubit could interact with any other. On a flat chip a qubit talks only to its neighbours, so moving it means swapping step by step, and every swap can fail.",
        "In April 2006 Svore, DiVincenzo and Terhal posted a paper that asked what this does to the threshold. They modelled a computer whose qubits sit on a two-dimensional lattice and can only act on nearest neighbours, with movement done by noisy SWAP gates. The error-correcting code was the concatenated Steane code, written [[7,1,3]]: seven physical qubits hold one logical qubit and any single error can be corrected. Concatenation means that each of the seven qubits is itself a seven-qubit block, and so on for as many levels as needed.",
        "Their result was a lower bound on the threshold of 1.85 × 10⁻⁵ for the local grid, assuming memory errors were a tenth of gate, measurement and preparation errors. For a comparable model without the locality restriction they got 3.61 × 10⁻⁵. So forcing everything to be local cut the threshold by less than a factor of two. The extra swaps hurt, but only moderately. The paper suggested the layout suited ion traps and solid-state devices.",
        "What the paper did not show is that such a computer is practical. A threshold near 10⁻⁵ means one failure in about 54,000 operations, far beyond the hardware of 2006. Still, it set a habit that runs through Svore’s career: take an abstract result and ask what it costs on a specific layout.",
      ],
      worked: {
        title: "How concatenation drives the error down, using the 2006 threshold",
        steps: [
          "A common rule for concatenated codes is p_L = p_th × (p / p_th)^(2^L), where p is the physical error rate, p_th the threshold and L the number of levels. Use the paper’s local bound p_th = 1.85 × 10⁻⁵.",
          "Suppose hardware reaches p = 1 × 10⁻⁶. The ratio p / p_th = 1 / 18.5 ≈ 0.054.",
          "Level 1 (7 physical qubits per logical qubit): p_L ≈ 1.85 × 10⁻⁵ × 0.054 ≈ 1.0 × 10⁻⁶. Barely better than doing nothing.",
          "Level 2 (49 qubits): exponent 4, so p_L ≈ 1.85 × 10⁻⁵ × 0.054⁴ ≈ 1.6 × 10⁻¹⁰.",
          "Level 3 (343 qubits): exponent 8, so p_L ≈ 1.85 × 10⁻⁵ × 0.054⁸ ≈ 1.3 × 10⁻¹⁵.",
          "Now try p = 5 × 10⁻⁶, only five times worse. The ratio is 0.27, and level 3 gives about 5 × 10⁻¹⁰ instead of 10⁻¹⁵. Being well below threshold matters far more than being just below it, and each level multiplies the qubit count by seven.",
        ],
      },
    },
    {
      heading: "QuArC and the idea of a full stack",
      paras: [
        "Inside Microsoft Research, Svore led the Quantum Architectures and Computation group, known as QuArC, in Redmond. Her Simons Foundation profile lists her as lead of the group, and the 2020 IEEE biography says QuArC created Azure Quantum, Microsoft’s cloud service for quantum hardware and software. That second statement is how the biography describes the group’s role, and other teams at Microsoft also worked on Azure Quantum. The University of Washington page credits her with founding Microsoft’s quantum software, algorithms and architecture programme and with leading the effort to bring the first quantum computers to Azure.",
        "The guiding idea is a stack, like the layers of a classical computer. At the top is an algorithm, written in a programming language. A compiler turns the program into a sequence of logical operations. An error-correction layer turns each logical operation into many physical operations on noisy qubits. At the bottom is the hardware, with its own gate speeds and error rates. Each layer hides detail from the one above it, and each layer can be studied and improved on its own.",
        "That was not how quantum computing worked in the 2000s. Algorithms were drawn as circuit diagrams, costed by counting gates on paper, and rarely tied to a specific code or device. Svore’s group pushed the view that an algorithm cannot be judged without carrying it all the way down: a method that saves qubits but needs ten times more T gates may be worse in practice. So the group built three kinds of tool: languages to write algorithms, simulators to check them on small cases, and estimators to cost them on large hypothetical machines.",
      ],
    },
    {
      heading: "LIQUi|>: a quantum language inside F#",
      paras: [
        "An early public result of that effort was LIQUi|>, described by Dave Wecker and Svore in a paper posted on 18 February 2014. It was an embedded domain-specific language: rather than inventing a new language from scratch, it added quantum operations to an existing one, F#, a functional language from Microsoft. A programmer wrote ordinary F# code that called gates, built circuits and asked for measurements.",
        "The paper presented LIQUi|> as a software architecture for the whole path from an algorithm to a run. It offered two simulation environments that trade off how many qubits can be simulated against what kinds of operation are allowed. The reason for such a trade-off is the cost of classical simulation. A full description of n qubits needs 2ⁿ complex amplitudes, so 30 qubits need about a billion numbers and 40 qubits about a trillion. A general simulator is limited to a few dozen qubits. A restricted simulator, for example one that handles only Clifford gates, can follow thousands of qubits because those circuits have a compact description. Being able to switch between the two lets a researcher check correctness on small instances and test error-correction circuits at larger sizes.",
        "Embedding a quantum language in a classical one has clear advantages: the host already has editors, libraries and a compiler. It also has a weakness that Svore’s later Q# paper names directly. A host language does not know what a qubit is. It will happily let a program copy a qubit reference and use it twice in one gate, or try to read a qubit’s value without measuring it. Those programs compile but make no physical sense, and the error appears only when the program runs, if at all.",
      ],
    },
    {
      heading: "Why chemistry: costing a nitrogen-fixing enzyme",
      paras: [
        "Svore’s group returned again and again to chemistry as the first useful job for a quantum computer. The clearest early statement is the paper “Elucidating reaction mechanisms on quantum computers”, posted on 11 May 2016 by Markus Reiher, Nathan Wiebe, Svore, Dave Wecker and Matthias Troyer, and later published in the Proceedings of the National Academy of Sciences. Its example is biological nitrogen fixation, the reaction by which the enzyme nitrogenase turns nitrogen from the air into ammonia.",
        "Why is this hard? The energy of a molecule is set by how its electrons arrange themselves, and the active site of nitrogenase contains several metal atoms whose electrons are strongly correlated. Classical methods that work well for most molecules give unreliable answers there, and exact classical methods scale exponentially with the number of orbitals. A quantum computer can represent each orbital with a qubit and use quantum phase estimation to read off the energy.",
        "The paper’s key move was to cost that calculation fully, including the overhead of quantum error correction and of compiling into a discrete gate set. Fault-tolerant machines run only Clifford gates plus the T gate. Each arbitrary rotation, needed millions of times in chemistry, must be approximated by a sequence of these, and the T gates are expensive because each needs a distilled magic state. The authors concluded that such problems could run in reasonable time on small fault-tolerant quantum computers, not the noisy devices of 2016.",
        "Resource estimates are not fixed numbers. They move whenever a layer of the stack is modelled more realistically or an algorithm is improved, which is why Svore’s group went on to build a general estimation framework rather than a single table. The 2022 framework described below uses a related chemistry example, a ruthenium catalyst.",
      ],
    },
    {
      heading: "Q#: a language built for quantum programs",
      paras: [
        "On 1 March 2018 Svore and nine colleagues, including Alan Geller, Matthias Troyer, Martin Roetteler, Mariia Mykhailova and Christopher Granade, posted the paper that describes it. The title calls Q# a high-level domain-specific language meant to enable scalable quantum computing and development. Unlike LIQUi|>, it is a language in its own right rather than a library inside another one.",
        "The abstract makes the argument plainly. Adding quantum libraries to an existing language, the common approach at the time, can permit computations that are meaningless, and it does not give a concise way to mix classical and quantum logic. Q# answers with four things: its own type system, a tightly constrained environment where classical and quantum steps can be interleaved safely, special syntax and symbolic code manipulation that automatically produce correct transformations of quantum operations, and functional constructs that make it easy to combine pieces.",
        "The third item is the most distinctive. Many quantum algorithms need not only a circuit U but also its inverse, U†, and controlled versions that act only when another qubit is 1. Writing these by hand is tedious and error-prone. In Q#, a programmer can declare that an operation supports these variants, and the compiler generates them. For the inverse, it reverses the order of the steps and inverts each one. For the controlled version, it adds the control to each step, with shortcuts where a step is known to be its own inverse.",
        "The constrained environment matters because a quantum program runs on a classical controller and a quantum processor at once, and some classical choices must be made within the qubits’ coherence time. Limiting what happens between quantum steps lets the compiler check that a program can actually run.",
      ],
    },
    {
      heading: "Resource estimation: from algorithm to physical qubits",
      paras: [
        "On 14 November 2022 Michael Beverland, Prakash Murali, Matthias Troyer, Svore and six colleagues posted “Assessing requirements to scale to practical quantum advantage”. It is the fullest statement of the stack idea in numbers. The authors built a framework that passes an application down through the layers, from algorithm to logical operations to error correction to physical qubits, and reports how many qubits and how much time each choice of hardware would need.",
        "The paper takes three applications. One is quantum dynamics: simulating a 100-spin two-dimensional transverse-field Ising model. One is quantum chemistry: a ruthenium catalyst molecule. One is factoring a 2,048-bit RSA number. At the logical level the dynamics problem needs 230 logical qubits and 2.4 million T states; chemistry needs 2,740 logical qubits and 5.4 × 10¹¹ T states; factoring needs 25,481 logical qubits and 1.5 × 10¹⁰ T states. Each problem also sets how low the logical error rate must be, from about 10⁻¹¹ for dynamics to about 10⁻¹⁷ for chemistry.",
        "Next the framework chooses a surface-code distance large enough to reach that error rate on each of six hypothetical qubit types. Four are gate-based: operation times of 100 microseconds or 50 to 100 nanoseconds, each at error rates of 10⁻³ or 10⁻⁴. Two are Majorana-based designs, with fast operations and low Clifford error rates but noisy non-Clifford gates. Finally it adds T-state factories to supply magic states fast enough.",
        "The headline conclusion in the abstract is that practical quantum advantage needs a machine with hundreds of thousands to millions of physical qubits, and that size, speed and controllability all matter. The table shows a selection of the paper’s results for the four gate-based qubit types.",
      ],
      table: {
        caption: "Selected physical resource estimates from Beverland, Svore and colleagues (arXiv 2211.07629, 2022). d is the surface-code distance; qubit counts in millions (M).",
        head: ["Application", "Qubit type (op time, error)", "d", "Physical qubits", "Runtime"],
        rows: [
          ["Ising dynamics, 100 spins", "100 µs, 10⁻³", "19", "3.0M", "29 minutes"],
          ["Ising dynamics, 100 spins", "50 ns, 10⁻⁴", "9", "0.68M", "0.56 seconds"],
          ["Ruthenium catalyst chemistry", "100 µs, 10⁻³", "33", "6.4M", "260 years"],
          ["Ruthenium catalyst chemistry", "50 ns, 10⁻⁴", "17", "1.9M", "1.0 month"],
          ["RSA-2048 factoring", "100 µs, 10⁻⁴", "13", "8.6M", "3.0 years"],
          ["RSA-2048 factoring", "50 ns, 10⁻³", "27", "37M", "1.5 days"],
          ["RSA-2048 factoring", "50 ns, 10⁻⁴", "13", "8.7M", "18 hours"],
        ],
      },
    },
    {
      heading: "Reading the estimates: size, speed and controllability",
      paras: [
        "Three lessons follow, one per qubit property. Size is driven by error rate through the code distance. Going from a physical error rate of 10⁻³ to 10⁻⁴ lets the code distance for factoring drop from 27 to 13, and the qubit count falls from 37 million to under 9 million. A tenfold improvement in qubit quality buys about a fourfold cut in machine size.",
        "Speed is the starkest lesson. The same chemistry problem on the same error rate takes about a month on nanosecond qubits and well over a century on microsecond ones. The paper says outright that runtimes of more than a century are impractical, and it sets a target: for a run of about a month on a few million physical qubits, logical operations need to take under about 10 microseconds, which needs physical gates of around 100 nanoseconds.",
        "Controllability shows up in the factory share. For the small dynamics problem, T factories take 95 per cent or more of the machine, since the algorithm is short but hungry for T states. For factoring, factories are about 1 per cent of the qubits, because the logical qubits themselves dominate. A designer who only counts logical qubits would get the dynamics machine wrong by a factor of twenty.",
        "What the study did not claim matters too. It models hypothetical hardware with uniform error rates and idealised classical control, says nothing about when such machines will exist, and depends on the algorithms known in 2022.",
      ],
      worked: {
        title: "Reproducing the 37 million qubit factoring estimate",
        steps: [
          "A rotated surface-code patch of distance d uses d² data qubits and about d² − 1 measurement qubits, so roughly 2d² physical qubits per logical qubit.",
          "For the 50 ns, 10⁻³ qubit type the paper uses d = 27. So one logical qubit costs about 2 × 27² = 2 × 729 = 1,458 physical qubits.",
          "Factoring needs 25,481 logical qubits: 25,481 × 1,458 ≈ 37.2 million physical qubits.",
          "The paper reports 37M, with factories adding only about 1 per cent. The rule of thumb gets within rounding.",
          "At 10⁻⁴ the distance is 13: 2 × 13² = 338 per logical qubit, and 25,481 × 338 ≈ 8.6 million, matching the 8.6M to 8.7M in the table.",
          "Runtime: 18 hours is 64,800 seconds. Divided by the 1.2 × 10¹⁰ logical time steps the paper lists for factoring, that is about 5.4 microseconds per logical step, consistent with the under 10 microseconds target.",
          "Speed ratio: 3.0 years is about 26,300 hours, and 26,300 ÷ 18 ≈ 1,460. The microsecond machine is about 1,500 times slower, between the 1,000 times ratio of measurement times and the 2,000 times ratio of gate times.",
        ],
      },
    },
    {
      heading: "Logical qubits on trapped ions, April 2024",
      paras: [
        "For most of the 2010s, logical qubits were estimated, not run. On 2 April 2024 a paper by A. Paetznick, M. P. da Silva, C. Ryan-Anderson and 29 others, with Svore as last author, was posted on arXiv. It combined Microsoft’s error-correction software with Quantinuum’s trapped-ion processor, which moves ions between zones of a chip so that any two can interact.",
        "They used two small codes. The [[7,1,3]] code, the same Steane code as in Svore’s 2006 paper, stores one logical qubit in seven physical qubits. The [[12,2,4]] code, from Emanuel Knill’s C4/C6 scheme, stores two logical qubits in twelve and can detect up to three errors. With the [[7,1,3]] code the logical error rates were 9.8 to 500 times lower than the physical ones; with the [[12,2,4]] code they were 4.7 to 800 times lower. The spread depends on post-selection: discarding runs where the code flagged a problem gives the better number. The paper also ran repeated rounds of error correction on the [[12,2,4]] code, and found that one full correction cycle, containing over 100 physical CNOT gates, had an error rate approaching that of just two physical CNOTs.",
        "Microsoft announced the result on 3 April. In a technical post, Dennis Tom and Svore wrote that four logical qubits were built from 30 of the machine’s 32 physical qubits, and that the logical circuit error rate was 10⁻⁵ against 8 × 10⁻³ for the same circuit on physical qubits, which Microsoft described as an 800-fold improvement. The test prepared entangled states and measured both halves; in 14,000 runs, the logical qubits never disagreed. Microsoft calls its software layer a qubit-virtualization system, a company name for encoding, error diagnosis, correction and run rejection combined.",
      ],
      worked: {
        title: "What “800 times better” and “14,000 runs without error” mean",
        steps: [
          "Physical circuit error rate: 8 × 10⁻³, or 8 failures per 1,000 runs. Logical circuit error rate: 1 × 10⁻⁵, or 1 failure per 100,000 runs.",
          "Ratio: 8 × 10⁻³ ÷ 1 × 10⁻⁵ = 800. In decibels, 10 × log₁₀(800) ≈ 29 dB, the figure Microsoft quoted.",
          "Expected failures in 14,000 physical runs: 14,000 × 0.008 = 112.",
          "Expected failures in 14,000 logical runs: 14,000 × 0.00001 = 0.14. The chance of seeing none at all is about e^(−0.14) ≈ 0.87.",
          "So zero observed errors is what you would expect, but it also means 14,000 runs cannot pin the logical rate down precisely: a true rate two or three times higher would still often give zero. The 10⁻⁵ figure is an estimate with wide error bars, not a measurement to two digits.",
        ],
      },
    },
    {
      heading: "Twelve logical qubits and a chemistry workflow",
      paras: [
        "Five months later the collaboration scaled up. In a post dated 10 September 2024 and signed as Technical Fellow, Advanced Quantum Development, Svore reported 12 logical qubits on Quantinuum’s H2 machine, which the post describes as having 56 qubits with 99.8 per cent two-qubit fidelity. All 12 logical qubits were entangled in a GHZ, or cat, state: every qubit 0 or every qubit 1, in superposition. The circuit error rate was 0.0011, against 0.024 for the same state on physical qubits, about 22 times better.",
        "A second test aimed at computation rather than storage: eight logical qubits ran five rounds of repeated error correction during a circuit, with an error rate of 0.002 against 0.023 for the physical version, about 11 times better. The post calls this the first demonstration of computation and error correction combined to beneficial effect, which is Microsoft’s framing of a measured 11-fold gap.",
        "The third piece was an end-to-end chemistry workflow. Classical tools in Azure Quantum Elements picked out the active space of an iron catalyst’s reaction intermediate; two logical qubits on Quantinuum’s H1 machine prepared states for it, and an AI model trained on their measurements estimated the ground-state energy. The estimate came within chemical accuracy, 1.6 millihartree, of the classically computed answer. The post is direct about the limit: classical computers can derive this answer, so it is not a scientific quantum advantage. It argues that such advantage will likely need about 100 logical qubits.",
        "The point of the chemistry run was the plumbing, not the answer: classical pre-processing, logical qubits and classical post-processing connected in one workflow.",
      ],
      table: {
        caption: "Logical-qubit demonstrations in 2024 involving Svore’s Microsoft team, as reported in the papers and posts checked. Improvement factors are Microsoft’s figures.",
        head: ["Date posted", "Hardware partner and platform", "Logical qubits", "Physical qubits or atoms", "Reported result"],
        rows: [
          ["2 to 3 April 2024", "Quantinuum, trapped ions", "4", "30 of 32 qubits", "Logical error 10⁻⁵ vs physical 8 × 10⁻³ (about 800×)"],
          ["2 April 2024", "Quantinuum, [[12,2,4]] code", "2 per block", "12 per block", "4.7× to 800× lower error, depending on post-selection"],
          ["10 September 2024", "Quantinuum H2, trapped ions", "12 (GHZ state)", "56-qubit machine", "0.0011 vs 0.024 (about 22×)"],
          ["10 September 2024", "Quantinuum H2, trapped ions", "8, five correction rounds", "56-qubit machine", "0.002 vs 0.023 (about 11×)"],
          ["18 November 2024", "Atom Computing, neutral ytterbium atoms", "24 (entangled)", "48 atoms", "Lost atoms caught and corrected, 1.8 on average"],
          ["18 November 2024", "Atom Computing, neutral ytterbium atoms", "up to 28 (Bernstein–Vazirani)", "112 atoms", "Better-than-physical logical performance"],
        ],
      },
    },
    {
      heading: "Neutral atoms and lost qubits with Atom Computing",
      paras: [
        "The second hardware partner was Atom Computing, which traps individual ytterbium atoms with laser light. The joint paper, first posted on 18 November 2024 with Ben Reichardt as first author, Benjamin Bloom as last author and Svore among the authors, now carries the title “Fault-tolerant quantum computation with a neutral atom processor”. It used a machine with 256 individually controlled atoms.",
        "Neutral atoms bring a failure mode that superconducting chips do not have: an atom can simply escape its trap. A missing qubit is a bad error if you do not know about it, but a manageable one if you do, because the code then knows exactly which position to treat as unknown. This is the idea of erasure conversion. The hardware is designed so that many errors end up as atom loss, and imaging the array shows which atoms are gone. A code that can correct one unknown error can typically handle two erasures, since the location is given.",
        "With this approach the team entangled 24 logical qubits encoded in 48 atoms, catching and correcting an average of 1.8 lost atoms during each run. In a second test they ran the Bernstein–Vazirani algorithm, which finds a hidden bit string in one query, on up to 28 logical qubits encoded in 112 atoms, and reported better-than-physical performance. The arithmetic of those numbers shows how lean the encodings were: two atoms per logical qubit in the entanglement test and four in the algorithm test. Encodings that small can detect errors or correct erasures, but they are far from the distance-13 to distance-27 surface codes in the 2022 estimates.",
        "Microsoft’s September 2024 post said Atom Computing’s second-generation systems were designed to hold over 1,200 physical qubits, a figure from the companies rather than a measured result. The University of Washington biography summarises the year by crediting Svore with demonstrating, with Quantinuum and Atom Computing, the first logical qubits with better-than-physical error rates.",
      ],
    },
    {
      heading: "What the 2024 results did and did not show",
      paras: [
        "The 2024 milestones showed three things. Logical qubits from small codes on two hardware types beat their physical qubits for the circuits tested. Repeated error correction could run mid-computation without making things worse. And one company’s software ran on two other companies’ hardware.",
        "Several things were not shown. The codes were small, distance 3 or 4 at most, so they correct only one error per block, while the 2022 estimates assume distances of 9 to 33. The best improvement factors depend on post-selection, which discards runs and therefore does not scale to long algorithms without cost. The circuits were short, and the chemistry example could be solved exactly on a laptop. None of these runs did anything a classical computer could not, and none tested the fast T-state factories that dominate real resource counts.",
        "Comparisons also need care. Microsoft’s ratios compare the same circuit run on logical and on physical qubits, a fair test of whether encoding helps but not a universal quality measure. The 800-fold, 22-fold and 11-fold figures are company claims backed by preprints.",
        "Set against the 2022 estimates, the gap is clear: the chemistry example needs 2,740 logical qubits with error rates near 10⁻¹⁷, while the 2024 machines had tens of logical qubits at circuit error rates near 10⁻³. The value of the work is that logical qubits moved from estimate to experiment on the same software stack.",
      ],
    },
    {
      heading: "Teaching, service and the move to NVIDIA",
      paras: [
        "Her 2020 IEEE biography says she taught an introductory quantum algorithms course at the University of Washington as part of the Northwest Quantum Nexus and published a paper on it. It lists her as chair of the 2017 Quantum Information Processing conference hosted by Microsoft Research, a member of DARPA’s Information Science and Technology study group and of the Department of Energy’s Advanced Scientific Computing Advisory Committee, and a representative for the Academic Alliance of the National Center for Women and Information Technology. The 2026 University of Washington page adds that she has advised the National Quantum Initiative, and her Simons Foundation profile lists her on a Scientific Advisory Board connected to the Flatiron Institute.",
        "Her listed honours include fellowship of AAAS, the American Physical Society and the Washington State Academy of Sciences, a Kavli Fellowship of the National Academy of Sciences and a place among UNESCO’s Quantum100 leaders; the pages checked give no years for these.",
        "By February 2026, the University of Washington listed her as Vice President of Applied Research for Quantum Computing at NVIDIA, after 19 years at Microsoft where her last titles were Technical Fellow and Vice President of Advanced Quantum Development. The sources checked do not give the month she moved. Her University of Washington public lecture on 10 February 2026 was titled “Designing the Accelerated Quantum Supercomputer: AI-First, Real-Time Required”. The title sums up where her stack thinking now points: a quantum processor tightly coupled to classical accelerators that decode errors and steer the computation in real time.",
        "That framing follows from the 2022 estimates. If a logical step must take a few microseconds, the classical decoder that reads syndrome data and decides on corrections must keep pace, for millions of qubits, without falling behind. Much of the engineering of a useful quantum computer is therefore classical engineering, which is the ground Svore has worked on since her web search days.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Threshold for a local two-dimensional architecture",
      year: "2006",
      description:
        "With David DiVincenzo and Barbara Terhal, she computed a lower bound of 1.85 × 10⁻⁵ on the fault-tolerance threshold for qubits restricted to nearest-neighbour gates on a flat lattice, using the concatenated Steane code and noisy SWAP gates for movement. The non-local bound was 3.61 × 10⁻⁵, so locality cost less than a factor of two. The work helped show that realistic chip layouts do not destroy fault tolerance.",
    },
    {
      title: "LIQUi|> quantum programming platform",
      year: "2014",
      description:
        "With Dave Wecker she described LIQUi|>, a quantum language embedded in F# with two simulation environments that trade qubit count against the class of supported operations. It offered one environment to write algorithms, test them on simulators and study error-correction circuits, and its limits as an embedded language are the ones the later Q# paper set out to fix.",
    },
    {
      title: "Q# language design",
      year: "2018",
      description:
        "As first author of the Q# paper, she set out why quantum programs need their own language rather than a library inside a classical one: a type system that knows about qubits, a constrained setting for mixing classical and quantum steps, automatic generation of inverse and controlled operations, and functional constructs for composing larger programs from smaller pieces.",
    },
    {
      title: "Layered resource estimation",
      year: "2022",
      description:
        "With Michael Beverland and colleagues she co-authored a framework that carries an application from algorithm to physical hardware and reports qubits and runtime. Its estimates, for example 37 million qubits and 1.5 days to factor RSA-2048 on 10⁻³ nanosecond qubits, showed that useful advantage needs hundreds of thousands to millions of qubits and fast operations.",
    },
    {
      title: "Logical qubits better than physical ones on trapped ions",
      year: "2024",
      description:
        "As last author on the Microsoft and Quantinuum paper, she helped show logical error rates 4.7 to 800 times below physical rates with a [[12,2,4]] code, depending on post-selection, plus repeated error correction. A September follow-up reported 12 entangled logical qubits with a 22-fold lower circuit error rate and a two-logical-qubit chemistry workflow.",
    },
    {
      title: "Logical qubits with erasure correction on neutral atoms",
      year: "2024",
      description:
        "With Atom Computing, her team entangled 24 logical qubits in 48 ytterbium atoms and ran Bernstein–Vazirani on up to 28 logical qubits in 112 atoms, correcting lost atoms that imaging detected. The work showed the same error-correction software running on a second, very different hardware type, one where many errors can be turned into erasures at known positions.",
    },
  ],
  honors: [
    { year: "2010", name: "Yahoo! Learning to Rank Challenge, winning team member" },
    { year: "2013", name: "ACM “Best of 2013” Notable Article award" },
    { year: "2018", name: "Named by Business Insider among the 39 most powerful female engineers" },
    { year: "By 2020", name: "Kavli Fellow of the National Academy of Sciences (year not given in sources checked)" },
    { year: "By 2026", name: "Fellow of the American Association for the Advancement of Science (year not given)" },
    { year: "By 2026", name: "Fellow of the American Physical Society (year not given)" },
    { year: "By 2026", name: "Fellow of the Washington State Academy of Sciences (year not given)" },
    { year: "By 2026", name: "Named one of UNESCO’s Quantum100 leaders" },
  ],
  publications: [
    {
      title: "Noise threshold for a fault-tolerant two-dimensional lattice architecture (with D. P. DiVincenzo and B. M. Terhal)",
      year: "2006",
      venue: "arXiv quant-ph/0604090",
      url: "https://arxiv.org/abs/quant-ph/0604090v1",
    },
    {
      title: "LIQUi|>: A software design architecture and domain-specific language for quantum computing (with D. Wecker)",
      year: "2014",
      venue: "arXiv 1402.4467",
      url: "https://web3.arxiv.org/abs/1402.4467",
    },
    {
      title: "Elucidating reaction mechanisms on quantum computers (Reiher, Wiebe, Svore, Wecker, Troyer)",
      year: "2016",
      venue: "arXiv 1605.03590; published in PNAS (DOI 10.1073/pnas.1619152114)",
      url: "https://arxiv.org/abs/1605.03590v2",
    },
    {
      title: "Q#: Enabling scalable quantum computing and development with a high-level domain-specific language",
      year: "2018",
      venue: "arXiv 1803.00652 (ACM DOI 10.1145/3183895.3183901)",
      url: "https://arxiv.org/abs/1803.00652",
    },
    {
      title: "Assessing requirements to scale to practical quantum advantage (Beverland et al.)",
      year: "2022",
      venue: "arXiv 2211.07629",
      url: "https://arxiv.org/abs/2211.07629",
    },
    {
      title: "Demonstration of logical qubits and repeated error correction with better-than-physical error rates (Paetznick et al.)",
      year: "2024",
      venue: "arXiv 2404.02280",
      url: "https://arxiv.org/abs/2404.02280v1",
    },
    {
      title: "Fault-tolerant quantum computation with a neutral atom processor (Reichardt et al.; first posted as “Logical computation demonstrated with a neutral atom quantum processor”)",
      year: "2024",
      venue: "arXiv 2411.11822",
      url: "https://arxiv.org/abs/2411.11822",
    },
  ],
  legacy: [
    "Svore’s main legacy is a way of working: never judge a quantum algorithm or a qubit in isolation, but carry it through every layer to a count of physical qubits and seconds, as in her 2006 threshold paper and her 2022 estimator.",
    "Her group’s languages are the second part of that legacy. LIQUi|> showed the value of a full simulation and compilation environment, and Q# argued that quantum code needs its own type system and automatically generated inverse and controlled operations. Both papers treat a quantum program as software that should be checked by a compiler and tested on a simulator before it ever reaches hardware.",
    "The 2024 logical-qubit experiments are her group’s most visible result. They did not deliver useful computation, and the improvement factors are company figures that depend on post-selection, but they moved logical qubits from paper to hardware on two platforms and showed that error-correction software can be written once and run on machines built by different companies.",
    "Her move to NVIDIA, listed by February 2026, follows the same line of thought into the classical side of the machine: if logical steps must take microseconds, decoding and control need classical accelerators coupled closely to the quantum processor. How that work turns out is still open as of this profile’s review date.",
  ],
  misconceptions: [
    {
      myth: "The 2024 Microsoft and Quantinuum result showed error-free quantum computing.",
      fact: "It showed logical circuit error rates well below physical ones for short circuits with small codes. The 800-fold figure is the best case under post-selection; the paper reports 4.7 to 800 times depending on how many runs are discarded, and the codes correct only one error per block.",
    },
    {
      myth: "Microsoft built the trapped-ion and neutral-atom machines used in 2024.",
      fact: "The hardware came from Quantinuum and Atom Computing. Microsoft’s contribution, led by Svore’s team, was the error-correction protocols and control software that Microsoft calls its qubit-virtualization system.",
    },
    {
      myth: "Q# is a Python library for quantum circuits.",
      fact: "Q# is a stand-alone language with its own type system and compiler. The 2018 paper argues against the library approach because a host language does not know what a qubit is and can allow meaningless programs.",
    },
    {
      myth: "The 2022 resource-estimation paper showed that quantum advantage is impossible.",
      fact: "It showed advantage needs large, fast machines: hundreds of thousands to millions of physical qubits, and physical gates near 100 nanoseconds for runs of about a month. It is a requirement list, not a verdict.",
    },
  ],
  faq: [
    {
      q: "What is Krysta Svore best known for?",
      a: "She is best known for leading Microsoft’s quantum software work. That includes the LIQUi|> and Q# programming languages, a resource estimator that costs algorithms on hypothetical hardware, and the error-correction software used in the 2024 logical-qubit experiments with Quantinuum and Atom Computing. Earlier, as a graduate student, she co-authored a paper on the fault-tolerance threshold of a two-dimensional nearest-neighbour architecture. Her common thread is the full stack: connecting an algorithm to the physical machine that would run it.",
    },
    {
      q: "Where did Krysta Svore study?",
      a: "According to her IEEE Quantum Week and Simons Foundation biographies, she earned a B.A. in mathematics at Princeton University in 2001, with minors in computer science and French, and a Ph.D. in computer science at Columbia University in 2006 with highest distinction. Her advisors were Alfred Aho and Joseph Traub. During her doctorate she spent time with Isaac Chuang at MIT and John Preskill at Caltech, and she interned at IBM Research with David DiVincenzo and Barbara Terhal.",
    },
    {
      q: "Why did Microsoft create Q# instead of using an existing language?",
      a: "The 2018 Q# paper argues that adding quantum libraries to an existing language can allow computations that make no physical sense, because the host language does not understand qubits, and that it offers no concise way to mix classical and quantum logic. Q# adds its own type system, a constrained environment for interleaving classical and quantum steps, automatic generation of inverse and controlled operations, and functional constructs for building larger programs from smaller ones.",
    },
    {
      q: "What does a resource estimate tell you?",
      a: "It tells you how big and how fast a quantum computer must be to run a given algorithm at a given accuracy. The 2022 framework co-authored by Svore starts from logical qubits and T states, chooses a surface-code distance for a particular hardware type, adds T-state factories, and reports physical qubits and runtime. For example, it estimates factoring a 2,048-bit RSA number needs about 8.7 million physical qubits and 18 hours on nanosecond qubits with 10⁻⁴ error rates.",
    },
    {
      q: "What did the April 2024 Quantinuum experiment show?",
      a: "It showed that logical qubits built with small error-correcting codes on Quantinuum’s trapped-ion processor had lower error rates than the physical qubits underneath. Microsoft reported four logical qubits from 30 physical qubits with a logical circuit error rate of 10⁻⁵ against 8 × 10⁻³ physically, an 800-fold gap. The paper reports a range of 4.7 to 800 times for the [[12,2,4]] code depending on post-selection, and shows repeated error correction as well.",
    },
    {
      q: "How did the Atom Computing work differ from the Quantinuum work?",
      a: "Atom Computing traps neutral ytterbium atoms with lasers, while Quantinuum uses trapped ions. A distinctive problem for atoms is that they can be lost from their traps. The joint paper designed the system so that many errors become detectable atom losses, called erasures, which are easier to correct because their location is known. It entangled 24 logical qubits in 48 atoms, correcting an average of 1.8 lost atoms, and ran an algorithm on up to 28 logical qubits.",
    },
    {
      q: "Does the 2024 chemistry demonstration show quantum advantage?",
      a: "No. Svore’s September 2024 post states that the chemistry calculation, which used two logical qubits to help estimate the ground-state energy of an iron catalyst’s active space, can be done by classical computers. It reached chemical accuracy, within 1.6 millihartree of the classical answer, but its purpose was to show an end-to-end workflow linking classical computing, logical qubits and AI. The post suggests scientific advantage will likely need about 100 logical qubits.",
    },
    {
      q: "Where does Krysta Svore work now?",
      a: "The University of Washington’s listing for its public lecture on 10 February 2026 gives her title as Vice President of Applied Research for Quantum Computing at NVIDIA. It says she spent 19 years at Microsoft before that, where her titles included Technical Fellow and Vice President of Advanced Quantum Development. The sources checked do not give the exact date she moved. Her lecture was about designing accelerated quantum supercomputers with real-time classical processing.",
    },
  ],
  related: [
    { label: "Resource estimation", href: "/dictionary/resource-estimation" },
    { label: "Logical qubit", href: "/dictionary/logical-qubit" },
    { label: "Surface code", href: "/dictionary/surface-code" },
    { label: "Steane code", href: "/dictionary/steane-code" },
    { label: "T gate", href: "/dictionary/t-gate" },
    { label: "Magic state distillation", href: "/dictionary/magic-state-distillation" },
    { label: "Erasure errors", href: "/dictionary/erasure-error" },
    { label: "Quantum compilers", href: "/dictionary/quantum-compiler" },
    { label: "Microsoft Quantum", href: "/companies/microsoft" },
    { label: "Microsoft Quantum Katas course", href: "/courses/microsoft-quantum-katas" },
  ],
  relatedPeople: ["david-divincenzo", "barbara-terhal", "isaac-chuang", "john-preskill", "emanuel-knill", "andrew-steane"],
  reviewed: "December 2026",
  sources: [
    {
      title: "IEEE Quantum Week 2020 (QCE20): Biography of Krysta Svore",
      url: "https://qce20.quantum.ieee.org/keynotes/krysta-svore",
      note: "Keynote biography: Princeton B.A. 2001 and Columbia Ph.D. 2006 with advisors Aho and Traub, QuArC leadership, UW course, QIP 2017 chair, advisory roles, Yahoo 2010 and ACM 2013 awards, Business Insider 2018, keynote title and date.",
    },
    {
      title: "Simons Foundation: Krysta Svore",
      url: "https://www.simonsfoundation.org/people/krysta-svore/",
      note: "Profile page: lead of the Microsoft Quantum Redmond (QuArC) group, Scientific Advisory Board membership, doctoral work with Chuang and Preskill, IBM internship with DiVincenzo and Terhal, degrees.",
    },
    {
      title: "University of Washington QuantumX: Krysta Svore (NVIDIA) public lecture",
      url: "https://www.quantumx.washington.edu/krysta-svore-nvidia-uw-public-lecture-in-quantum-science-and-engineering-rsvp/",
      note: "February 2026 lecture page: NVIDIA title, 19 years at Microsoft, Technical Fellow and VP titles, 2024 logical-qubit work, fellowships (AAAS, APS, WSAS), Kavli Fellow, UNESCO Quantum100, lecture title.",
    },
    {
      title: "Azure Quantum Blog: How Microsoft and Quantinuum achieved reliable quantum computing (Tom and Svore, 3 April 2024)",
      url: "https://azure.microsoft.com/en-us/blog/quantum/2024/04/03/how-microsoft-and-quantinuum-achieved-reliable-quantum-computing/",
      note: "Checked authorship and date, four logical qubits from 30 of 32 physical qubits, logical error 10⁻⁵ vs physical 8 × 10⁻³, 800× and 29 dB claims, 14,000 runs, 99.8% two-qubit fidelity.",
    },
    {
      title: "arXiv 2404.02280: Demonstration of logical qubits and repeated error correction with better-than-physical error rates",
      url: "https://arxiv.org/abs/2404.02280v1",
      note: "Abstract page: author list with K. M. Svore last, posting date 2 April 2024, [[7,1,3]] and [[12,2,4]] codes, 9.8–500× and 4.7–800× ranges, repeated correction cycles with over 100 CNOTs.",
    },
    {
      title: "Azure Quantum Blog: Microsoft and Quantinuum create 12 logical qubits and demonstrate a hybrid end-to-end chemistry simulation (Svore, 10 September 2024)",
      url: "https://azure.microsoft.com/en-us/blog/quantum/2024/09/10/microsoft-and-quantinuum-create-12-logical-qubits-and-demonstrate-a-hybrid-end-to-end-chemistry-simulation",
      note: "Checked her title, H2 machine description, 12-qubit GHZ error rates (0.0011 vs 0.024), eight-qubit five-round result (0.002 vs 0.023), chemistry workflow and chemical accuracy, no-advantage statement, Atom Computing 1,200-qubit design claim.",
    },
    {
      title: "arXiv 2411.11822: Fault-tolerant quantum computation with a neutral atom processor",
      url: "https://arxiv.org/abs/2411.11822",
      note: "Abstract page: authors including K. M. Svore, posting date 18 November 2024, 256 ytterbium atoms, 24 logical qubits in 48 atoms, 1.8 lost atoms corrected on average, Bernstein–Vazirani on 28 logical qubits in 112 atoms.",
    },
    {
      title: "arXiv quant-ph/0604090: Noise threshold for a fault-tolerant two-dimensional lattice architecture",
      url: "https://arxiv.org/abs/quant-ph/0604090v1",
      note: "Abstract page: authors Svore, DiVincenzo, Terhal; posted 12 April 2006; concatenated [[7,1,3]] code, nearest-neighbour lattice with noisy SWAPs, thresholds 1.85 × 10⁻⁵ (local) and 3.61 × 10⁻⁵ (non-local).",
    },
    {
      title: "arXiv 1402.4467: LIQUi|>: A software design architecture and domain-specific language for quantum computing",
      url: "https://web3.arxiv.org/abs/1402.4467",
      note: "Abstract page: authors Wecker and Svore, posted 18 February 2014, F# as the host language, two simulation environments trading qubit count against supported operations.",
    },
    {
      title: "arXiv 1605.03590: Elucidating reaction mechanisms on quantum computers",
      url: "https://arxiv.org/abs/1605.03590v2",
      note: "Abstract page: authors Reiher, Wiebe, Svore, Wecker, Troyer; posted 11 May 2016; nitrogenase example; estimates including error-correction and gate-set compilation overheads; PNAS DOI.",
    },
    {
      title: "arXiv 1803.00652: Q#: Enabling scalable quantum computing and development with a high-level domain-specific language",
      url: "https://arxiv.org/abs/1803.00652",
      note: "Abstract page: ten authors with Svore first, posted 1 March 2018, argument against library-based approaches, the four language features, ACM DOI.",
    },
    {
      title: "arXiv 2211.07629: Assessing requirements to scale to practical quantum advantage (abstract)",
      url: "https://arxiv.org/abs/2211.07629",
      note: "Abstract page: author list, posting date 14 November 2022, conclusion that hundreds of thousands to millions of physical qubits are needed, and the size, speed and controllability framing.",
    },
    {
      title: "arXiv 2211.07629: Assessing requirements to scale to practical quantum advantage (full text PDF)",
      url: "https://arxiv.org/pdf/2211.07629",
      note: "Full text: Table I logical counts for the three applications, Table II qubit parameter sets, Table IV code distances, physical qubits and runtimes, and the speed targets used in this profile.",
    },
  ],
};
