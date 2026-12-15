import type { Person } from "../people";

export const person: Person = {
  slug: "michael-nielsen",
  name: "Michael A. Nielsen",
  nationality: "Educated in Australia (University of Queensland); lives in Toronto",
  field: "Quantum information theory, quantum computing, open science",
  affiliations: [
    "University of Queensland (undergraduate studies; later Foundation Professor of Quantum Information Science)",
    "University of New Mexico (Fulbright Scholar in Carlton Caves’s group)",
    "California Institute of Technology (Richard Chace Tolman Fellow)",
    "Los Alamos National Laboratory",
    "Perimeter Institute for Theoretical Physics (Senior Faculty)",
    "Recurse Center, Y Combinator Research and the Astera Institute (research fellowships)",
  ],
  era: "algorithms",
  shortBio:
    "Theorist who co-wrote the standard quantum computing textbook, proved the majorization rule for entanglement conversion and later turned to open science and tools for thought.",
  whyTheyMatter:
    "Michael Nielsen gave quantum information several of its working tools. His 1999 majorization theorem says exactly when one entangled pure state of two parties can be turned into another using only local operations and classical messages,, showing that entanglement cannot be ranked on one scale. His 2004 cluster-state scheme cut the cost of optical quantum logic from tens of thousands of optical elements per gate to a few hundred. His geometric view of circuits, developed with colleagues in Queensland, recast the size of a circuit as the length of a shortest path. With Isaac Chuang he wrote the textbook through which many researchers first met the subject. He then left a tenured post to argue for open science and to build new kinds of explanatory media.",
  life: [
    { year: "1992", event: "Aged 18, takes his first quantum mechanics class, from Gerard Milburn at the University of Queensland, and starts working on quantum computing." },
    { year: "Mid-1990s", event: "Joins Carlton Caves’s group at the University of New Mexico as a Fulbright Scholar; writes the thesis “Quantum Information Theory”." },
    { year: "1996", event: "Meets Isaac Chuang at a six-month quantum information programme in Santa Barbara, and visits John Preskill’s group at Caltech." },
    { year: "1998", event: "With Emanuel Knill and Raymond Laflamme, posts a liquid-state NMR experiment on complete quantum teleportation (arXiv, 8 November 1998), later in Nature." },
    { year: "1998", event: "A quantum teleportation experiment he took part in is listed among Science magazine’s Top Ten Breakthroughs of 1998, according to his biographical note." },
    { year: "1998", event: "Posts “Conditions for a class of entanglement transformations” from Caltech (arXiv, 20 November 1998), the majorization theorem." },
    { year: "1999", event: "The majorization paper appears in Physical Review Letters 83, 436–439, on 12 July 1999." },
    { year: "2000", event: "Cambridge University Press publishes the first edition of Quantum Computation and Quantum Information, written with Isaac Chuang." },
    { year: "2004", event: "Posts “Optical quantum computation using cluster states” (arXiv, 2 February 2004), later Physical Review Letters 93, 040503." },
    { year: "2005", event: "Posts “A geometric approach to quantum circuit lower bounds” (arXiv, 11 February 2005)." },
    { year: "2006", event: "Publishes “Quantum Computation as Geometry” with Mark Dowling, Mile Gu and Andrew Doherty, all at the University of Queensland, in Science." },
    { year: "2007", event: "Leaves the University of Queensland, where he had risen to Foundation Professor, for the Perimeter Institute in Canada." },
    { year: "2008", event: "Gives up his senior faculty position to work full time as an advocate of open science." },
    { year: "2011", event: "Reinventing Discovery is named one of the best books of 2011 by the Financial Times and the Boston Globe." },
    { year: "2011–2015", event: "Writes the free online book Neural Networks and Deep Learning, then becomes a research fellow at the Recurse Center in New York." },
    { year: "2019", event: "With Andy Matuschak, publishes Quantum Country, quantum computing essays in a spaced-repetition “mnemonic medium”." },
    { year: "2026", event: "In a note dated November 2026, takes Neural Networks and Deep Learning offline, saying he does not want to help train people for frontier AI work." },
  ],
  story: [
    {
      heading: "From a Brisbane lecture hall to New Mexico",
      paras: [
        "Nielsen’s route into the subject began in 1992 at the University of Queensland. In a 2022 oral history for Caltech’s Heritage Project he recalls taking his first quantum mechanics course that year, aged 18, from the quantum optics theorist Gerard Milburn, and his 2020 biographical note dates his start in quantum computing to the same year. His undergraduate thesis was on Bell inequalities.",
        "Milburn suggested that he go to the University of New Mexico for graduate work. There he joined Carlton Caves’s group as a Fulbright Scholar, as the textbook’s author note records. Nielsen describes about three years of work on a thesis he simply called “Quantum Information Theory”.",
        "None of the pages we opened gives Nielsen’s date or place of birth, or the year his doctorate was conferred, so this profile leaves those out. The interview mentions that he left Australia for graduate study, and the Cambridge and Princeton author notes say he now lives in Toronto. We describe his nationality on that basis rather than guess.",
      ],
    },
    {
      heading: "Santa Barbara, Caltech and a teleported state",
      paras: [
        "In the second half of 1996 a six-month programme on quantum information ran at Santa Barbara. Nielsen told the Caltech interviewer that this was where he and Isaac Chuang spent the most time together, and where they began work on quantum process tomography and gate teleportation, ideas explained with their own worked examples in our Chuang profile.",
        "Late in 1996 Nielsen visited John Preskill’s group at Caltech. He spent a month there the following summer and then returned as a postdoctoral researcher, holding the Richard Chace Tolman Fellowship, which his 1998 majorization preprint acknowledges. He also worked at Los Alamos National Laboratory, which the book’s author note lists among his positions.",
        "From Los Alamos came an experiment. In November 1998 Nielsen, Emanuel Knill and Raymond Laflamme posted “Complete quantum teleportation using nuclear magnetic resonance”, later published in Nature. The word “complete” in the title refers to the last step of the protocol, the correction the receiver applies once the sender’s measurement result arrives. In this experiment the state moved over inter-atomic distances, between nuclei within molecules in liquid solution, and the abstract stresses that the full procedure, final stage included, was carried out. It also says the team used decoherence deliberately as a tool and reconstructed the overall operation by process tomography, putting the 1996 theory to use.",
        "Nielsen’s 2020 note says this was one of the teleportation experiments chosen for Science magazine’s list of the top ten breakthroughs of 1998. Our Chuang profile discusses the main caveat about room-temperature NMR experiments of that period: whether such weakly polarised ensembles carry genuine entanglement was disputed at the time.",
      ],
    },
    {
      heading: "How the textbook came about",
      paras: [
        "The book that most students know as “Nielsen and Chuang” began as a suggestion to Chuang. In the Caltech interview Nielsen explains that after Chuang finished his Stanford thesis in December 1996, an editor at Cambridge University Press proposed turning it into a book. Chuang asked Nielsen to write it with him. The result, Quantum Computation and Quantum Information, was first published in 2000. A 10th anniversary edition followed in 2010, which Cambridge’s catalogue lists as January 2011, and the copyright page we checked records a printing labelled version 16, July 2025.",
        "In their anniversary introduction the authors say they wrote in the late 1990s, as the field’s basic questions came into focus, and that the book had since shifted from a survey of the research frontier to a foundation for the subject. Nielsen’s 2020 note calls it the most highly cited physics work of the previous 30 years, based on Google Scholar data to about 2015; we report that as his statement.",
        "Our Chuang profile describes the book’s structure and its chapter on physical hardware. Two other chapters carry Nielsen’s research most directly. Chapter 9, “Distance measures for quantum information”, sets out trace distance and fidelity, the two standard ways to say how close two quantum states are, and the closely related question of how well a channel preserves information. Section 12.5, “Entanglement as a physical resource”, opens with the transformation of two-party pure-state entanglement, which is the subject of his majorization theorem, before moving on to distillation and dilution and their link with error correction.",
      ],
    },
    {
      heading: "Entanglement as something you can spend",
      paras: [
        "By the late 1990s entanglement was treated as a resource that two parties hold and spend, in teleportation, dense coding and key distribution. That raises an accountant’s question: if Alice and Bob share one entangled state, can they turn it into another using only operations on their own particles plus ordinary messages? This cheap set is called local operations and classical communication, LOCC.",
        "Local operations cannot create entanglement from nothing, so a product state never becomes an entangled one; yet a maximally entangled pair can, through teleportation, become any two-qubit state. Before 1999 there was no general rule for the cases in between, one copy at a time.",
        "The key simplification is the Schmidt decomposition. After a suitable change of basis on each side, any two-party pure state is a sum of matched pairs: √λ1 |11⟩ + √λ2 |22⟩ + …, with non-negative weights adding to one. These Schmidt coefficients are also the eigenvalues of Alice’s reduced density matrix, and since local basis changes are free, they carry everything that matters about the entanglement.",
        "So the question is about lists of numbers. Given a sorted starting list λψ and target list λφ, when can LOCC carry ψ to φ? A natural guess is that the entropy of the list, the entropy of entanglement, must not increase. Nielsen’s theorem shows that this guess is right for two-dimensional systems but too weak in general, and replaces it with a condition from the mathematical theory of majorization.",
      ],
    },
    {
      heading: "The majorization theorem",
      paras: [
        "A list x is majorized by a list y, written x ≺ y, when y is at least as concentrated as x at every scale. Sort both lists from largest to smallest. Compare the largest entries, then the sums of the two largest, then the sums of the three largest, and so on. If every partial sum of x is less than or equal to the corresponding partial sum of y, and the full sums are equal, then x ≺ y. Nielsen’s paper uses exactly this definition and notes that it is a partial order: two lists need not be comparable at all.",
        "Theorem 1 of the paper says that ψ can be converted to φ by LOCC if and only if λψ ≺ λφ. The direction is the one that trips people up. The starting state must be the more spread out, more evenly weighted one, and the target must be more concentrated. A maximally entangled state of two qubits has Schmidt list (1/2, 1/2), which is majorized by every other two-entry list, so it can be converted to any two-qubit pure state. A product state has list (1, 0), which majorizes everything, so nothing entangled can be made from it.",
        "The proof is constructive. By an earlier result of Lo and Popescu, Alice can do all the work with one generalised measurement whose result she sends to Bob. Majorization theory says x ≺ y means x can be reached from y by at most d − 1 “T-transforms” that each mix two entries, and Nielsen matched each with a two-outcome measurement, so at most d − 1 bits of communication are needed.",
        "The entropy guess survives as a consequence: entropy and other Schur-concave functions give necessary conditions. For qubits there is one partial sum, so entropy alone decides; from three dimensions upwards it is one constraint among several.",
      ],
      worked: {
        title: "Checking two conversions with Schmidt coefficients",
        steps: [
          "Qubits: ψ has Schmidt list (0.8, 0.2) and φ has (0.9, 0.1). The one partial sum to compare is 0.8 against 0.9. Since 0.8 ≤ 0.9, λψ ≺ λφ and ψ → φ is possible; the reverse fails. Entropy agrees: 0.722 bits falls to 0.469 bits.",
          "Qutrits: ψ = (0.6, 0.3, 0.1) and φ = (0.7, 0.2, 0.1). Partial sums are 0.6, 0.9, 1.0 for ψ and 0.7, 0.9, 1.0 for φ. Every sum for ψ is ≤ the matching one for φ, so ψ → φ is possible.",
          "How many steps? Mix the first two entries of φ with weight t: t × 0.7 + (1 − t) × 0.2 = 0.6 gives t = 0.8, and then 0.8 × 0.2 + 0.2 × 0.7 = 0.30. That reproduces ψ, so one two-outcome measurement by Alice and one classical bit suffice, within the bound d − 1 = 2.",
          "Entropy allows, majorization forbids: ψ′ = (0.4, 0.4, 0.2) has entropy 1.522 bits and φ′ = (0.5, 0.25, 0.25) has 1.500 bits, so entropy falls.",
          "But the partial sums are 0.4, 0.8 for ψ′ and 0.5, 0.75 for φ′. The second comparison fails (0.8 > 0.75), so ψ′ → φ′ is impossible, and the reverse fails at the first sum (0.5 > 0.4). The two states are incomparable.",
        ],
      },
    },
    {
      heading: "What the theorem settled and what it left open",
      paras: [
        "The headline conclusion of the 1999 paper is in its abstract: two-party systems have essentially different types of entanglement. If entanglement were a single quantity, like energy, any two states could be ranked and the poorer could always be made from the richer. Incomparable pairs show that this is false for single copies. The paper gives its own three-dimensional example of such a pair, and it cites earlier work by Bennett, Popescu, Rohrlich and Smolin for incomparable states shared among three parties.",
        "The paper also offers a conjecture rather than a theorem: for large dimensions, almost every pair of randomly chosen pure states should be incomparable. The heuristic is that the running differences between two random partial-sum sequences behave like a random walk, and a random walk of many steps almost always crosses zero somewhere, which breaks majorization in one direction or the other. Nielsen labels this as an argument, not a proof.",
        "The theorem covers pure states, two parties, single copies and exact conversion. It says nothing directly about mixed states or about three or more parties. In the many-copy limit it reproduces the result of Bennett and colleagues that n copies convert back and forth with about n times the entanglement entropy in maximally entangled pairs, which is why entropy works well for large batches and poorly for single states.",
        "Later work extended the question, for example to conversions allowed to fail with some probability; those papers are outside the sources checked here. The table gives some practice with the test.",
      ],
      table: {
        caption: "Majorization checks for sample Schmidt lists (our calculations; entropy in bits)",
        head: ["Start ψ", "Target φ", "Partial sums ψ / φ", "Entropy ψ → φ", "Convertible?"],
        rows: [
          ["(0.5, 0.5)", "(0.8, 0.2)", "0.5 / 0.8", "1.000 → 0.722", "Yes"],
          ["(0.9, 0.1)", "(0.8, 0.2)", "0.9 / 0.8", "0.469 → 0.722", "No"],
          ["(0.6, 0.3, 0.1)", "(0.7, 0.2, 0.1)", "0.6, 0.9 / 0.7, 0.9", "1.296 → 1.157", "Yes"],
          ["(0.4, 0.4, 0.2)", "(0.5, 0.25, 0.25)", "0.4, 0.8 / 0.5, 0.75", "1.522 → 1.500", "No (incomparable)"],
          ["(1/3, 1/3, 1/3)", "any three-entry list", "1/3, 2/3 / at least 1/3, 2/3", "1.585 → any lower", "Yes"],
        ],
      },
    },
    {
      heading: "How close are two quantum states?",
      paras: [
        "Much of quantum information is about being nearly right, and making “nearly” precise needs a distance between states. Chapter 9 of the Nielsen and Chuang textbook built the standard toolkit from two measures, trace distance and fidelity, and much of the vocabulary used in experimental papers today comes from that chapter.",
        "The trace distance D between density matrices ρ and σ is half the sum of the absolute eigenvalues of ρ − σ. If you are handed one of the two with equal odds, the best measurement guesses right with probability 1/2 + D/2. For one qubit, D is half the straight-line distance between the Bloch vectors.",
        "Fidelity F measures overlap. For pure states it is the absolute value of the inner product; for density matrices diagonal in the same basis it is the sum of square roots of products of matching entries. The textbook does not square fidelity, while many later papers do: 0.99 in one convention is about 0.98 in the other.",
        "Section 9.2.3 relates the two measures, and the standard inequalities that tie them together are 1 − F ≤ D ≤ √(1 − F²). For pure states the right-hand inequality becomes an equality.",
      ],
      worked: {
        title: "Trace distance and fidelity for two simple pairs of states",
        steps: [
          "Pair 1: |0⟩ and |+⟩ = (|0⟩ + |1⟩)/√2. The inner product is 1/√2, so F = 0.7071, and for pure states D = √(1 − F²) = √0.5 = 0.7071.",
          "Check with Bloch vectors (0, 0, 1) and (1, 0, 0): their separation is √2, and half of it is 0.7071.",
          "Best guessing probability: 1/2 + D/2 = 0.8536, which equals cos²(π/8).",
          "Pair 2: ρ = diag(3/4, 1/4) and σ = diag(1/2, 1/2). ρ − σ = diag(1/4, −1/4), so D = 0.25.",
          "F = √(3/4 × 1/2) + √(1/4 × 1/2) = 0.6124 + 0.3536 = 0.9659.",
          "Check: 1 − F = 0.0341 and √(1 − F²) = 0.2588, and 0.0341 ≤ 0.25 ≤ 0.2588. A fidelity near 0.97 still leaves a 62.5 percent chance of guessing right, better than a coin toss.",
        ],
      },
    },
    {
      heading: "Optical quantum computing and the cluster-state shortcut",
      paras: [
        "Photons make excellent carriers of quantum information. They hardly interact with their surroundings and move at the speed of light. They also hardly interact with each other, which is a problem when you need a two-qubit gate. Knill, Laflamme and Milburn (KLM) showed that beam splitters, phase shifters, single-photon sources and detectors, with fast feedforward of measurement results, are in principle enough for universal quantum computing. The catch was cost. Their entangling gates succeed only some of the time, and making them nearly deterministic requires many extra photons and many repeated gates.",
        "Nielsen’s 2004 paper puts the KLM cost at about 300 successful gates of a type that works with probability 9/16 for one entangling gate that works 95 percent of the time: tens of thousands of optical elements per gate.",
        "Separately, Robert Raussendorf and Hans Briegel had proposed a completely different model of computation. You first prepare a large entangled state, the cluster state, by putting every qubit in |+⟩ and applying a controlled-phase gate between neighbours on a lattice. After that, all computation is done by measuring single qubits one by one, with the choice of measurement basis depending on earlier results. Entangling gates are used only to build the resource, never during the computation itself.",
        "Nielsen saw that the two ideas fit together. In the cluster model the unreliable gates are used only to build the resource in advance, so a failed attempt can be repaired before any computation touches it. Measuring a cluster qubit in the computational basis simply removes it, up to a known correction on its neighbours, and a failed gate of the KLM family measures its qubits in that same basis. A failure therefore costs a site or two of cluster, not the computation. The table lists the gates the paper uses.",
      ],
      table: {
        caption: "Nondeterministic optical gates used or cited in Nielsen’s 2004 cluster-state paper (counts as given in the paper)",
        head: ["Gate", "Success probability", "Optical resources stated", "Role in the scheme"],
        rows: [
          ["Knill’s destructive CPHASE", "2/27", "2 phase shifters, 4 beam splitters, 2 single photons, 2 detectors", "Simplest known option; failure destroys the inputs"],
          ["CZ with n = 1", "1/4", "8 beam splitters, 4 detectors, 4 single-photon preparations", "Used in the alternative microcluster scheme"],
          ["CZ with n = 2", "4/9", "fewer than 70 beam splitters, 30 detectors, 12 single photons", "Main gate for growing the cluster"],
          ["CZ with n = 3", "9/16", "not itemised", "KLM baseline: about 300 successes for one 95 percent gate"],
        ],
      },
    },
    {
      heading: "Growing a cluster one site at a time",
      paras: [
        "The heart of the 2004 paper is a counting argument. The CZ gate with n = 2 is built from two teleportation steps, each succeeding with probability 2/3. If the first step fails, the gate aborts without harming the other qubit, so each attempt to add a bond succeeds with probability 2/3 overall. A failure measures out the cluster qubit that was targeted, shortening the cluster by one.",
        "Nielsen treats the length of the cluster as a random walk. Some attempts attach a new site by one bond; others need two bonds, and those riskier attempts lose ground on average. Alternating the two, the walk still drifts forward, and the paper concludes that a cluster of s sites needs roughly 9s attempts. Only the leading edge of the cluster needs to exist at once, since sites are added as earlier ones are measured away.",
        "Counting the sites that gates and single-qubit rotations consume, the paper’s fair estimate is about 24 successful CZ gates with n = 2 per entangling gate, which, at fewer than 70 beam splitters each, is consistent with the abstract’s figure of a few hundred optical elements on average. A scheme by Yoran and Reznik, by the paper’s comparison, needs two to three times as many optical elements.",
        "Two limits are stated in the paper itself. The logical gates are deterministic only under the assumption of ideal optical elements; photon loss, detector inefficiency and imperfect sources are not part of the count. And a simpler variant that glues small clusters together using only the 1/4 gate is easier to demonstrate but has a polynomial overhead, so the 4/9 route was the one Nielsen judged more promising. In his 2020 note Nielsen writes that the optical cluster-state approach was then being pursued by the company PsiQuantum; we report that as his statement, not as a description of any current machine.",
      ],
      worked: {
        title: "The random-walk arithmetic behind “about 9 attempts per site”",
        steps: [
          "A single-bond attempt adds a site with probability 2/3 and removes one with probability 1/3: expected change 2/3 − 1/3 = +1/3 site.",
          "A double-bond attempt, by the paper’s accounting of its failure modes, changes the cluster by −1/9 site on average.",
          "One of each gives 1/3 − 1/9 = 2/9 site per two attempts, so 2 ÷ (2/9) = 9 attempts per site.",
          "A 100-site cluster therefore needs about 900 attempts at the 4/9 gate, against the KLM baseline of about 300 successful 9/16 gates for a single 95 percent entangling gate.",
        ],
      },
    },
    {
      heading: "Circuit size as a distance",
      paras: [
        "Back in Queensland, Nielsen turned to a question that sounds as if it belongs to computer science rather than geometry: how many one- and two-qubit gates does it take to build a given n-qubit unitary? Upper bounds are easy to come by, since you can always write down some circuit. Lower bounds, which prove that no shorter circuit exists, are notoriously hard, in classical as well as quantum complexity.",
        "His February 2005 preprint treated a computation as a path through the space of unitaries, generated by a time-varying Hamiltonian, with a cost that makes many-body terms expensive. The cheapest path to the target is a geodesic, and for suitable costs, called Finsler metrics, its length bounds from below the size of any exact circuit without ancilla qubits.",
        "Why might that help? A partial circuit tells you very little about how it must continue. A geodesic is different: once its starting point and initial velocity are fixed, the geodesic equation determines the rest of it. That rigidity is what makes geometry attractive for proving that something cannot be done cheaply. The 2005 paper found a large family of exact solutions, which it called Pauli geodesics, and proved that for unitaries diagonal in the computational basis, a unique minimal geodesic must be of this kind.",
        "The 2006 Science paper with Mark Dowling, Mile Gu and Andrew Doherty closed the loop. Its cost function is the square root of the sum of squared coefficients of one- and two-body Pauli terms plus p² times those of all terms on three or more qubits. With p large, cheap paths avoid many-body terms, and the authors proved that a geodesic of length d yields a circuit of O(n⁶d³) one- and two-qubit gates approximating the target to a fixed small error. Up to polynomial factors, distance and circuit size measure the same thing.",
      ],
      worked: {
        title: "Pricing a Hamiltonian in the penalty metric",
        steps: [
          "Take n = 3 and the paper’s penalty p = 4^n = 64.",
          "Hamiltonian A has coefficients 0.3 on X1 and 0.4 on Z1Z2. Its cost is √(0.09 + 0.16) = 0.5.",
          "Hamiltonian B adds 0.2 on the three-body term X1Y2Z3. Its cost is √(0.25 + 4,096 × 0.04) = √164.09 ≈ 12.81, about 25 times A. Minimal paths steer around such terms.",
          "With a three-body coefficient of 0.002 the cost is √(0.25 + 0.0164) ≈ 0.516, barely above A: the penalty bites only when many-body terms carry weight.",
          "The paper’s Lemma 1 bounds the error from deleting many-body terms by 2^n d / p, which is d / 2^n for p = 4^n. For n = 10 and d = 50 that is 50 / 1,024 ≈ 0.049.",
        ],
      },
    },
    {
      heading: "What the geometry delivered and what it did not",
      paras: [
        "The geometric programme gave quantum computing a new language. Problems about circuit optimisation could be posed as problems in differential geometry, a mature field with powerful tools. The Science paper hopes it might help find new algorithms or prove limits on quantum computers. The table shows how lopsided the space is: very few directions are cheap.",
        "The papers list substantial open problems. A full classification of geodesics is missing; finding the right initial velocity for the shortest geodesic is not in general easy; constant Hamiltonians usually do not give geodesics. For diagonal unitaries, finding the shortest Pauli geodesic is equivalent to an exponentially large closest-vector problem on a lattice, believed hard in general.",
        "The 2005 paper did produce one strong negative statement: all but a doubly exponentially small fraction of diagonal unitaries have minimal Pauli geodesics of exponential length. That is a statement about the Pauli family of paths. It becomes a circuit lower bound only where the overall shortest geodesic is known to be a Pauli geodesic, which the paper guarantees when the minimal geodesic is unique, and the abstract states the result in exactly those careful terms.",
        "The bounds are also loose. The O(n⁶d³) construction shows that distance and circuit size are polynomially related, which is the conceptual point, but the authors note that the overhead factors could probably be improved with a more careful analysis. As far as the opened papers go, no specific, useful family of unitaries had been proved hard by this route. The lasting effect is a way of thinking: that the complexity of a quantum operation can be pictured as a length, with all the intuition that brings.",
      ],
      table: {
        caption: "Dimensions of the space of n-qubit unitaries versus the number of cheap directions (our counts: 4^n − 1 Pauli directions in total; 3n one-body plus 9 × n(n − 1)/2 two-body)",
        head: ["Qubits n", "All directions (4^n − 1)", "One- and two-body directions", "Cheap share"],
        rows: [
          ["1", "3", "3", "100%"],
          ["2", "15", "15", "100%"],
          ["3", "63", "36", "57%"],
          ["5", "1,023", "105", "10%"],
          ["10", "1,048,575", "435", "0.04%"],
          ["20", "about 1.1 × 10^12", "1,770", "about 1.6 × 10^-7 %"],
        ],
      },
    },
    {
      heading: "Leaving physics for open science",
      paras: [
        "His biographical note records that he was Foundation Professor of Quantum Information Science at the University of Queensland, where he co-founded and directed a quantum information initiative that grew to about 30 people, and the textbook’s author note adds that he was a Federation Fellow there. In 2007, according to the Caltech interview, he left Queensland for the Perimeter Institute for Theoretical Physics, where the author notes list him as a senior faculty member.",
        "He did not stay in physics long after that. His note says he left a senior faculty position in 2008 to work full time as an advocate of open science. In the interview he describes living largely on savings during those years. The textbook’s author note puts it simply: he left Perimeter to write a book about open science.",
        "That book is Reinventing Discovery: The New Era of Networked Science. Princeton University Press, which lists a 2012 copyright and a 2020 paperback, describes its argument that online tools are amplifying the collective intelligence of science, possibly the largest change in its practice in over three centuries, with examples such as the Polymath Project, an online collaboration in mathematics, and Galaxy Zoo, which drew in amateur astronomers. His note says the Financial Times and the Boston Globe named it among the best books of 2011, and also credits him with helping researchers at Google AI launch Distill, an interactive open journal for machine learning research.",
      ],
    },
    {
      heading: "Neural networks, Quantum Country and tools for thought",
      paras: [
        "Between 2011 and 2015 Nielsen wrote a free online book, Neural Networks and Deep Learning. The post announcing its first chapter says it builds, from scratch, a short program that recognises handwritten digits, and that later chapters would stress durable ideas such as backpropagation; readers could support it through Indiegogo. In the Caltech interview he says he wrote it “accidentally”. His 2020 note reports more than 5 million readers in 232 countries.",
        "Around 2015 he took up a research fellowship at the Recurse Center in New York, then moved to Y Combinator’s research arm in San Francisco and later to the Astera Institute, where the interview describes him as a research fellow. His note calls these unusually independent fellowships. The theme he gives to this period is tools for thought: software and media that help people understand and create, rather than simply store information.",
        "Quantum Country, written with Andy Matuschak and published in 2019, is the most visible result. Its main essay, “Quantum computing for the very curious”, is a standard introduction with an unusual twist: review questions are embedded in the text, and readers are quizzed again later, on an expanding schedule. The essay explains that a correct answer pushes the next review further away and a wrong one brings it closer, and its review interface labels stages from 5 days and 2 weeks through 1 month and 2 months to long-term. Reviews take a few minutes per session, the essay says. Nielsen later told the Caltech interviewer that he saw the project as an experiment in building tools rather than a return to quantum research.",
        "The newest entry in this story is a decision, not a publication. A note on the Neural Networks and Deep Learning site, dated November 2026 and signed by Nielsen, says he has taken the book down. His stated reason is that he does not want, in his words, “to help (even in a very small way) train people to contribute to this work”, meaning frontier AI development; the note is followed by essays explaining his concerns. We report the decision and his stated reason without comment.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Majorization criterion for entanglement transformations",
      year: "1999",
      description:
        "Proved that a two-party pure state can be converted into another by local operations and classical communication exactly when the first state’s Schmidt coefficients are majorized by the second’s. The proof gives an explicit protocol needing at most d − 1 bits of communication, shows that entropy decides convertibility only for qubits, and reveals incomparable pairs, so single-copy entanglement cannot be ranked on one scale.",
    },
    {
      title: "Quantum Computation and Quantum Information (with Isaac Chuang)",
      year: "2000",
      description:
        "Co-wrote the graduate textbook that set out the circuit model, quantum algorithms, physical realisations, noise, distance measures, error correction and quantum information theory in one consistent notation. First published by Cambridge University Press in 2000, with a 10th anniversary edition in 2010, it remains in print and is the shared starting point for most researchers in the field.",
    },
    {
      title: "Complete teleportation in NMR (with Knill and Laflamme)",
      year: "1998",
      description:
        "Carried out every stage of the teleportation protocol, including the receiver’s final conditional correction, between nuclei within a molecule in liquid-state NMR. The experiment also put quantum process tomography into practice and used decoherence deliberately as part of the protocol. Nielsen’s biographical note says a teleportation experiment he worked on was among Science’s top ten breakthroughs of 1998.",
    },
    {
      title: "Optical quantum computation using cluster states",
      year: "2004",
      description:
        "Combined the nondeterministic optical gates of Knill, Laflamme and Milburn with the cluster-state model of Raussendorf and Briegel. Failed gates only shorten the cluster, which is built before computing starts, so logical gates become deterministic with ideal components. The estimate fell from tens of thousands of optical elements per entangling gate to a few hundred.",
    },
    {
      title: "Geometric lower bounds on quantum circuits",
      year: "2005",
      description:
        "Showed that the length of the shortest geodesic from the identity to a target unitary, in suitable Finsler metrics that penalise many-body Hamiltonian terms, bounds from below the number of gates in any exact ancilla-free circuit. Identified Pauli geodesics and linked the shortest of them, for diagonal unitaries, to a closest-vector problem on a lattice.",
    },
    {
      title: "Quantum computation as geometry (with Dowling, Gu and Doherty)",
      year: "2006",
      description:
        "Proved, for a Riemannian metric with a penalty on three-or-more-body terms, that a geodesic of length d yields a circuit of O(n⁶d³) one- and two-qubit gates approximating the target. Together with the lower bound, this makes geometric distance and circuit size polynomially equivalent, turning optimal circuit design into a search for shortest paths.",
    },
  ],
  honors: [
    { year: "1990s", name: "Fulbright Scholar at the University of New Mexico (listed in the Cambridge author note)" },
    { year: "1998", name: "Richard Chace Tolman Fellowship at Caltech (acknowledged in his November 1998 majorization preprint)" },
    { year: "1998", name: "A teleportation experiment he took part in named among Science magazine’s Top Ten Breakthroughs of 1998 (per his biographical note)" },
    { year: "Before 2007", name: "Federation Fellow, University of Queensland (listed in the Cambridge author note)" },
    { year: "2011", name: "Reinventing Discovery named among the best books of 2011 by the Financial Times and the Boston Globe (per his biographical note)" },
  ],
  publications: [
    { title: "Complete quantum teleportation using nuclear magnetic resonance (with E. Knill and R. Laflamme)", year: "1998", venue: "Nature (DOI 10.1038/23891); arXiv quant-ph/9811020", url: "https://arxiv.org/abs/quant-ph/9811020" },
    { title: "Conditions for a class of entanglement transformations", year: "1999", venue: "Physical Review Letters 83, 436–439; arXiv quant-ph/9811053", url: "https://arxiv.org/abs/quant-ph/9811053" },
    { title: "Quantum Computation and Quantum Information (with I. L. Chuang)", year: "2000", venue: "Cambridge University Press; 10th anniversary edition 2010", url: "https://www.cambridge.org/universitypress/subjects/physics/quantum-physics-quantum-information-and-quantum-computation/quantum-computation-and-quantum-information-10th-anniversary-edition" },
    { title: "Optical quantum computation using cluster states", year: "2004", venue: "Physical Review Letters 93, 040503; arXiv quant-ph/0402005", url: "https://arxiv.org/abs/quant-ph/0402005" },
    { title: "A geometric approach to quantum circuit lower bounds", year: "2005", venue: "arXiv quant-ph/0502070", url: "https://arxiv.org/abs/quant-ph/0502070" },
    { title: "Quantum Computation as Geometry (with M. R. Dowling, M. Gu and A. C. Doherty)", year: "2006", venue: "Science (DOI 10.1126/science.1121541); arXiv quant-ph/0603161", url: "https://arxiv.org/abs/quant-ph/0603161" },
  ],
  legacy: [
    "For many physicists and computer scientists, the Nielsen and Chuang textbook defined what the field was. Its circuit notation, operator-sum description of noise and chapter on distance measures became common language, and it is still in print a quarter of a century on.",
    "The majorization theorem changed how entanglement is discussed. Before 1999 it was natural to ask how much entanglement a state has; afterwards it was clear that for single copies the better question is which states can be reached from which, and that the answer is a partial order with incomparable pairs. It also brought the mathematics of majorization into quantum information.",
    "His cluster-state paper showed that nondeterministic optical gates become far cheaper when used only to build a resource state in advance, turning measurement-based computing into a hardware strategy for photons. The idea that a resource state can absorb the randomness of probabilistic gates is the core of the scheme, and his 2020 note says a company, PsiQuantum, was then pursuing optical cluster states.",
    "The geometric programme gave quantum complexity a picture in which the cost of an operation is a distance, with open problems its authors stated clearly.",
    "Outside physics his influence runs through open science and experiments in explanation, from Reinventing Discovery to Quantum Country.",
  ],
  misconceptions: [
    {
      myth: "Entanglement can always be measured by a single number, so a more entangled state can always be turned into a less entangled one.",
      fact: "Nielsen’s majorization theorem shows that for single copies of two-party pure states, conversion requires a whole list of partial-sum inequalities. Entropy suffices only for qubits. From three dimensions upwards some pairs are incomparable: neither can be turned into the other, even when one has higher entropy.",
    },
    {
      myth: "In the majorization theorem, the starting state must majorize the target.",
      fact: "It is the other way round. ψ can be converted to φ exactly when the Schmidt list of ψ is majorized by that of φ, meaning ψ is more evenly spread and φ more concentrated. That is why a maximally entangled pair can reach every other state and a product state can reach none of the entangled ones.",
    },
    {
      myth: "The geometric approach proved that certain quantum algorithms need exponentially many gates.",
      fact: "The papers proved that geodesic distance and circuit size are polynomially related and that almost all diagonal unitaries have exponentially long minimal Pauli geodesics. They did not produce a general lower bound for a concrete useful family of unitaries, and they list the classification of geodesics as an open problem.",
    },
  ],
  faq: [
    {
      q: "Who is Michael Nielsen?",
      a: "Michael A. Nielsen is a theorist educated at the University of Queensland and the University of New Mexico who held posts at Los Alamos, Caltech, Queensland and the Perimeter Institute. He co-wrote Quantum Computation and Quantum Information with Isaac Chuang and proved the majorization theorem for entanglement transformations. In 2008 he left academic physics to work on open science, and he has since held independent research fellowships focused on tools for thought.",
    },
    {
      q: "What does Nielsen’s majorization theorem say in plain words?",
      a: "Write each two-party pure state in its Schmidt form and list its Schmidt coefficients from largest to smallest. Then ψ can be turned into φ using only local operations and classical communication if and only if every partial sum of ψ’s list is at most the matching partial sum of φ’s list. In other words, you can only move towards more concentrated, less evenly spread lists.",
    },
    {
      q: "Why is entropy not enough to decide whether one entangled state can become another?",
      a: "Entropy compresses a whole list of Schmidt coefficients into one number. For qubits the list has only two entries, so one number captures it and entropy decides. With three or more entries there are several partial sums to compare, and entropy can fall while one of the partial-sum conditions fails. Our worked example converts (0.4, 0.4, 0.2) towards (0.5, 0.25, 0.25): entropy falls slightly, but the two-term partial sum breaks the rule, so the conversion is impossible.",
    },
    {
      q: "What are trace distance and fidelity, and which convention does the textbook use?",
      a: "Trace distance is half the sum of absolute eigenvalues of the difference of two density matrices; 1/2 + D/2 is the best probability of telling the two states apart with one measurement. Fidelity measures overlap; for pure states it is the absolute value of their inner product. Nielsen and Chuang define fidelity without squaring, while many experimental papers report the squared version, so the same pair of states can be quoted with two different numbers.",
    },
    {
      q: "What is the geometric approach to quantum circuits?",
      a: "It treats a quantum computation as a path through the space of all unitaries, driven by a time-varying Hamiltonian whose cost grows steeply for terms acting on three or more qubits. The shortest path from the identity to a target unitary has a length that, up to polynomial factors, equals the number of one- and two-qubit gates needed. Nielsen introduced the lower-bound side in 2005, and the 2006 Science paper with Dowling, Gu and Doherty supplied the matching upper bound.",
    },
    {
      q: "Why did Nielsen leave academic physics?",
      a: "According to his biographical note, he left a senior faculty position in 2008 to work full time as an advocate of open science, after moving from the University of Queensland to the Perimeter Institute in 2007. The textbook author note says he left Perimeter to write a book about open science. That book, Reinventing Discovery, argues that online collaboration is changing how scientific discoveries are made, using examples such as the Polymath Project and Galaxy Zoo.",
    },
    {
      q: "What is Quantum Country?",
      a: "Quantum Country is a set of free essays on quantum computing and quantum mechanics written by Andy Matuschak and Michael Nielsen and published in 2019. Review questions are embedded in the text, and readers are quizzed again later on a schedule that stretches after correct answers and shrinks after mistakes. The authors present it as a “mnemonic medium”, an experiment in making long-term memory of technical material a deliberate choice rather than an accident.",
    },
    {
      q: "Is Neural Networks and Deep Learning still available?",
      a: "Not from its author. Nielsen wrote the free online book between 2011 and 2015, and his 2020 note reported more than 5 million readers. In a note dated November 2026 on the book’s own site he says he has taken it down because he does not wish to help train people for frontier AI work. Essays on the same page set out his reasons.",
    },
  ],
  related: [
    { label: "Schmidt decomposition", href: "/dictionary/schmidt-decomposition" },
    { label: "Trace distance", href: "/dictionary/trace-distance" },
    { label: "Quantum state fidelity", href: "/dictionary/quantum-state-fidelity" },
    { label: "Entanglement distillation", href: "/dictionary/entanglement-distillation" },
    { label: "Cluster state", href: "/dictionary/cluster-state" },
    { label: "Measurement-based quantum computing", href: "/dictionary/measurement-based-quantum-computing" },
    { label: "Linear optical quantum computing", href: "/dictionary/linear-optical-quantum-computing" },
    { label: "Quantum teleportation", href: "/dictionary/quantum-teleportation" },
    { label: "Quantum process tomography", href: "/dictionary/quantum-process-tomography" },
    { label: "Density matrices and mixed states", href: "/learn/density-matrices-mixed-states" },
  ],
  relatedPeople: ["isaac-chuang", "john-preskill", "emanuel-knill", "raymond-laflamme", "charles-bennett"],
  reviewed: "December 2026",
  sources: [
    { title: "Michael Nielsen: Biographical Background (June 2020 PDF, michaelnielsen.org)", url: "https://michaelnielsen.org/bio_michael_nielsen_06_2020.pdf", note: "Start of quantum computing work in 1992, Foundation Professor role and Queensland initiative of about 30 people, leaving a senior faculty post in 2008, return to research around 2015, Science top ten of 1998, best books of 2011, Distill, PsiQuantum remark and neural networks book reader figures." },
    { title: "Caltech Heritage Project: interview with Michael Nielsen (11 October 2022)", url: "https://heritageproject.caltech.edu/interviews/michael-nielsen", note: "First quantum mechanics class with Gerard Milburn in 1992 at 18, Bell-inequality undergraduate thesis, Caves group and thesis title, 1996 Santa Barbara programme with Chuang, Caltech postdoc with Preskill, origin of the textbook, 2007 move to Perimeter, Recurse Center, YC Research and Astera fellowship." },
    { title: "Cambridge University Press: Quantum Computation and Quantum Information, 10th Anniversary Edition", url: "https://www.cambridge.org/universitypress/subjects/physics/quantum-physics-quantum-information-and-quantum-computation/quantum-computation-and-quantum-information-10th-anniversary-edition", note: "January 2011 listing, chapter titles including chapter 9 on distance measures, 598 exercises, and the author note listing Fulbright, Tolman Fellow, Los Alamos, Queensland Foundation Professor and Federation Fellow, and Perimeter roles." },
    { title: "Cambridge University Press: front matter of the 10th Anniversary Edition (PDF)", url: "https://assets.cambridge.org/97811070/02173/frontmatter/9781107002173_frontmatter.pdf", note: "First publication in 2000, anniversary edition 2010, printing version 16 of July 2025, section titles 9.2 and 12.5, the authors’ anniversary introduction, and the note that he left Perimeter to write on open science and lives in Toronto." },
    { title: "arXiv: Nielsen, Conditions for a class of entanglement transformations", url: "https://arxiv.org/abs/quant-ph/9811053", note: "Abstract page (20 November 1998 submission, DOI) and the linked full text: Theorem 1 and its direction, majorization definition, d − 1 T-transforms and bits, entropy for qubits, incomparable states, random-pair conjecture, Caltech affiliation and Tolman Fellowship acknowledgement." },
    { title: "Caltech Authors: record for Conditions for a Class of Entanglement Transformations", url: "https://authors.library.caltech.edu/records/5hv5c-y1c31", note: "Physical Review Letters 83(2), 436–439, published 12 July 1999, received 2 December 1998, Caltech affiliation." },
    { title: "arXiv: Nielsen, Knill and Laflamme, Complete quantum teleportation using nuclear magnetic resonance", url: "https://arxiv.org/abs/quant-ph/9811020", note: "Authors, 8 November 1998 submission, Nature DOI 10.1038/23891, and the abstract’s points on the full protocol including the final stage, process tomography and deliberate use of decoherence." },
    { title: "arXiv: Nielsen, Optical quantum computation using cluster states", url: "https://arxiv.org/abs/quant-ph/0402005", note: "Abstract page (2 February 2004, DOI 10.1103/PhysRevLett.93.040503) and linked full text: gate success probabilities and resources, 2/3 teleportation steps, random-walk growth of 9 attempts per site, about 24 gates per entangling gate, KLM and Yoran-Reznik comparisons, ideal-component assumption." },
    { title: "arXiv: Nielsen, A geometric approach to quantum circuit lower bounds", url: "https://arxiv.org/abs/quant-ph/0502070", note: "Submission date 11 February 2005 and the abstract: Finsler metrics, geodesic length as a lower bound for ancilla-free exact circuits, Pauli geodesics, closest vector problem, exponential length for almost all diagonal unitaries." },
    { title: "arXiv: Nielsen, Dowling, Gu and Doherty, Quantum Computation as Geometry", url: "https://arxiv.org/abs/quant-ph/0603161", note: "Abstract page (March 2006 posting, Science DOI 10.1126/science.1121541) and linked full text: Queensland affiliations, cost function with p² penalty, p = 4^n, Lemma 1 bound, O(n⁶d³) gate construction and listed open problems." },
    { title: "Princeton University Press: Reinventing Discovery", url: "https://press.princeton.edu/books/ebook/9780691202853/reinventing-discovery", note: "2020 paperback and ebook, 2012 copyright, description of the book’s argument with the Polymath Project and Galaxy Zoo, and author note (lives in Toronto)." },
    { title: "Neural Networks and Deep Learning (book site, takedown note)", url: "https://neuralnetworksanddeeplearning.com/", note: "Note dated November 2026 and signed by Nielsen: the book was written between 2011 and 2015 and has been taken down; the short quoted sentence giving his reason." },
    { title: "Michael Nielsen blog: Neural Networks and Deep Learning, first chapter goes live", url: "https://michaelnielsen.org/blog/neural-networks-and-deep-learning-first-chapter-goes-live/", note: "First chapter’s handwritten-digit program, focus on core ideas such as backpropagation, Indiegogo support, and expected completion in 2014." },
    { title: "Quantum Country: Quantum computing for the very curious", url: "https://quantum.country/qcvc", note: "Authors Andy Matuschak and Michael Nielsen, 2019 date, mnemonic medium description, expanding review schedule and its stage labels, reading time of an hour or two and few-minute review sessions." },
  ],
};
