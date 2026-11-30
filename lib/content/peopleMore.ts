import type { Person } from "./people";

const R = "November 2026";

export const morePeople: Person[] = [
  {
    slug: "paul-benioff",
    name: "Paul Benioff",
    born: "1930",
    died: "2022",
    nationality: "American",
    field: "Physics",
    affiliations: ["Argonne National Laboratory"],
    era: "foundations",
    shortBio: "Argonne physicist who in 1980 described the first quantum mechanical model of a computer.",
    whyTheyMatter:
      "Before Feynman’s talk and Deutsch’s paper, Benioff showed that a computer could be described entirely by quantum mechanics and still behave like a Turing machine. That answered a basic worry: could quantum theory support computation at all?",
    life: [
      { year: "1930", event: "Born in the United States." },
      { year: "1970s", event: "Works at Argonne National Laboratory on physics and, later, on the physics of computation." },
      { year: "1980", event: "Publishes a microscopic quantum mechanical Hamiltonian model of Turing machines in the Journal of Statistical Physics." },
      { year: "1982", event: "Extends the models in further papers; his work is presented at the same 1981 MIT conference where Feynman spoke." },
      { year: "2022", event: "Dies." },
    ],
    story: [
      {
        heading: "The first quantum model of computation",
        paras: [
          "Benioff’s 1980 paper wrote down a Hamiltonian, the quantum description of energy and time evolution, for a system that steps through the operations of a Turing machine. The model computes by evolving unitarily, so no information is lost and no measurement is needed between steps. It was not yet a quantum computer in the modern sense, because it did not use superposition to gain speed, but it showed that quantum mechanics is compatible with digital computation.",
          "Feynman and Deutsch built on this foundation. Deutsch’s 1985 paper and Feynman’s 1981 talk are better known, and Benioff is often left out of popular accounts, which is why he is worth reading about.",
        ],
      },
    ],
    keyContributions: [
      { title: "Quantum Hamiltonian model of a Turing machine", year: "1980", description: "Showed that computation can be carried out by a system that follows quantum dynamics." },
    ],
    publications: [
      { title: "The computer as a physical system: a microscopic quantum mechanical Hamiltonian model of computers as represented by Turing machines", year: "1980", venue: "Journal of Statistical Physics 22" },
    ],
    legacy: ["His work is the earliest step in the chain that leads from Turing machines to quantum circuits."],
    misconceptions: [{ myth: "Feynman and Deutsch started quantum computing alone.", fact: "Benioff’s 1980 model came first, and Yuri Manin also raised the idea of quantum computing in 1980." }],
    faq: [{ q: "Did Benioff invent the quantum computer?", a: "He described the first quantum mechanical model of a computer. Universal quantum computing with advantages came with Deutsch’s work." }],
    related: [
      { label: "Quantum computing basics", href: "/learn" },
      { label: "Quantum vs classical computing", href: "/quantum-vs-classical" },
    ],
    relatedPeople: ["richard-feynman", "david-deutsch", "rolf-landauer"],
    reviewed: R,
  },
  {
    slug: "rolf-landauer",
    name: "Rolf Landauer",
    born: "1927",
    died: "1999",
    birthplace: "Stuttgart, Germany",
    nationality: "American",
    field: "Physics of computation",
    affiliations: ["IBM Research"],
    era: "foundations",
    shortBio: "IBM physicist who argued that information is physical and showed that erasing a bit has an unavoidable energy cost.",
    whyTheyMatter:
      "Landauer’s slogan that information is physical shaped everything that followed. His 1961 principle linked computation to thermodynamics and led Bennett to reversible computing, a precondition for thinking of computers as quantum systems. He was also an early sceptic of quantum computing, which kept the field honest about noise and error.",
    life: [
      { year: "1927", event: "Born in Stuttgart, Germany; emigrates to the United States as a child." },
      { year: "1950s", event: "Joins IBM and works on solid-state physics and the physics of information." },
      { year: "1961", event: "Publishes “Irreversibility and heat generation in the computing process”." },
      { year: "1990s", event: "Raises hard questions about errors and decoherence in proposed quantum computers." },
      { year: "1999", event: "Dies." },
    ],
    story: [
      {
        heading: "Landauer’s principle",
        paras: [
          "Landauer argued that logically irreversible operations, such as erasing a bit, must dissipate a minimum amount of heat, about kT ln 2, where k is Boltzmann’s constant and T the temperature. Computation that avoids erasure can in principle be done with no minimum cost. This tied information theory to the second law of thermodynamics. The bound has since been tested in laboratory experiments at very small scales.",
        ],
      },
      {
        heading: "A constructive sceptic",
        paras: [
          "In the 1990s, when Shor’s algorithm made quantum computing exciting, Landauer pointed out that real devices are noisy and that ideal quantum operations do not exist in practice. Error-correction theory was developed in part in response to such concerns, and his doubts remain a useful checklist.",
        ],
      },
    ],
    keyContributions: [
      { title: "Landauer’s principle", year: "1961", description: "Erasing information has a minimum thermodynamic cost." },
      { title: "Information is physical", year: "1990s", description: "A guiding view that information processing is governed by physical law." },
    ],
    publications: [
      { title: "Irreversibility and heat generation in the computing process", year: "1961", venue: "IBM Journal of Research and Development 5" },
    ],
    legacy: ["Reversibility, central to quantum gates, grew out of questions he raised."],
    faq: [{ q: "What is Landauer’s principle?", a: "A lower bound on the heat released when one bit of information is erased: kT ln 2." }],
    related: [{ label: "Quantum vs classical computing", href: "/quantum-vs-classical" }],
    relatedPeople: ["charles-bennett", "paul-benioff", "richard-feynman"],
    reviewed: R,
  },
  {
    slug: "gilles-brassard",
    name: "Gilles Brassard",
    born: "1955",
    birthplace: "Montreal, Canada",
    nationality: "Canadian",
    field: "Computer science",
    affiliations: ["Université de Montréal"],
    era: "foundations",
    shortBio: "Montreal computer scientist who co-created BB84 quantum key distribution and quantum teleportation.",
    whyTheyMatter:
      "Brassard and Charles Bennett turned quantum mechanics into practical cryptography. Brassard also contributed to amplitude amplification, the generalisation of Grover’s search, and to the theory of what quantum computers cannot do.",
    life: [
      { year: "1955", event: "Born in Montreal." },
      { year: "1979", event: "Meets Charles Bennett and begins work on quantum cryptography." },
      { year: "1984", event: "Co-proposes the BB84 protocol." },
      { year: "1993", event: "Co-authors the quantum teleportation paper." },
      { year: "1997", event: "Co-authors with Bennett, Bernstein and Vazirani the paper on strengths and weaknesses of quantum computing." },
      { year: "2000", event: "Amplitude amplification published with Høyer, Mosca and Tapp (arXiv 1997)." },
      { year: "2018", event: "Shares the Wolf Prize in Physics with Bennett." },
      { year: "2023", event: "Shares the ACM Turing Award and the Breakthrough Prize in Fundamental Physics with Bennett (the Breakthrough also shared with Deutsch and Shor)." },
    ],
    story: [
      {
        heading: "From quantum money to quantum keys",
        paras: [
          "Brassard and Bennett met in 1979 and discovered a shared interest in Stephen Wiesner’s unpublished idea of unforgeable quantum money. They realised that the same physics could be used to distribute secret keys. BB84 appeared in 1984, and a prototype followed in 1989. Brassard has also worked on classical cryptography and on communication complexity, and he has been a long-term teacher at Montreal.",
        ],
      },
      {
        heading: "Amplitude amplification",
        paras: [
          "With Høyer, Mosca and Tapp, he generalised Grover’s algorithm so that any quantum procedure with some success probability can be boosted by repeated reflections. The method, along with amplitude estimation, is a standard tool in quantum algorithm design.",
        ],
      },
    ],
    keyContributions: [
      { title: "BB84", year: "1984", description: "First quantum key distribution protocol, with Bennett." },
      { title: "Quantum teleportation", year: "1993", description: "Co-author of the protocol that transfers an unknown quantum state using entanglement." },
      { title: "Amplitude amplification and estimation", year: "1997–2002", description: "Generalised Grover’s search into a toolkit." },
    ],
    honors: [{ year: "2018", name: "Wolf Prize in Physics (shared)" }, { year: "2023", name: "ACM A. M. Turing Award (shared)" }],
    publications: [
      { title: "Quantum amplitude amplification and estimation (with Høyer, Mosca, Tapp)", year: "2002", venue: "Contemporary Mathematics 305", url: "https://arxiv.org/abs/quant-ph/0005055" },
      { title: "Strengths and weaknesses of quantum computing", year: "1997", venue: "SIAM Journal on Computing 26", url: "https://arxiv.org/abs/quant-ph/9701001" },
    ],
    legacy: ["Commercial quantum key distribution traces back to the 1984 paper."],
    faq: [{ q: "Did Brassard win the Turing Award?", a: "Yes, in 2023, shared with Charles Bennett, for their work on quantum cryptography." }],
    related: [
      { label: "BB84 protocol", href: "/algorithms/bb84-protocol" },
      { label: "Grover’s algorithm", href: "/algorithms/grovers-algorithm" },
    ],
    relatedPeople: ["charles-bennett", "lov-grover", "umesh-vazirani"],
    reviewed: R,
  },
  {
    slug: "umesh-vazirani",
    name: "Umesh Vazirani",
    nationality: "American",
    field: "Computer science",
    affiliations: ["University of California, Berkeley"],
    era: "algorithms",
    shortBio: "Berkeley computer scientist who helped found quantum complexity theory and mapped the limits of quantum speedups.",
    whyTheyMatter:
      "With Ethan Bernstein he formalised how to measure the power of quantum computers, and with Bennett, Bernstein and Brassard he showed that quantum computers probably cannot solve NP-complete problems by brute force. That result is the main reason serious researchers do not claim quantum computers solve everything instantly.",
    life: [
      { year: "1993", event: "With Ethan Bernstein, publishes work on quantum complexity theory, including the Bernstein–Vazirani algorithm." },
      { year: "1997", event: "With Bennett, Bernstein and Brassard, publishes the paper on strengths and weaknesses of quantum computing." },
      { year: "2000s", event: "Co-directs the Berkeley Quantum Information and Computation Center." },
    ],
    story: [
      {
        heading: "Defining the rules",
        paras: [
          "Bernstein and Vazirani defined a quantum Turing machine rigorously, showed that it could be simulated efficiently by a universal one, and identified a problem where quantum computers beat classical ones by a growing margin in a query model. Their work set up the complexity class BQP that researchers use to say what quantum computers can solve efficiently.",
        ],
      },
      {
        heading: "Limits and verification",
        paras: [
          "The 1997 result that search by brute force has an optimal square root speedup underlies the understanding that Grover’s algorithm is the best one can do for unstructured search. Vazirani has also worked on testing quantum devices and generating certified randomness, with Mahadev and others on verifying quantum computation using classical methods.",
        ],
      },
    ],
    keyContributions: [
      { title: "Quantum complexity theory", year: "1993", description: "With Bernstein, defined the quantum Turing machine and the class BQP." },
      { title: "Bernstein–Vazirani algorithm", year: "1993", description: "Finds a hidden string with one query, versus n classically." },
      { title: "Limits of quantum search", year: "1997", description: "Showed that unstructured search cannot be sped up by more than a square root." },
    ],
    publications: [
      { title: "Quantum complexity theory", year: "1997", venue: "SIAM Journal on Computing 26 (STOC 1993)" },
      { title: "Strengths and weaknesses of quantum computing", year: "1997", venue: "SIAM Journal on Computing 26", url: "https://arxiv.org/abs/quant-ph/9701001" },
    ],
    legacy: ["Textbooks and courses on quantum computing, including at Berkeley, follow the complexity framework he helped build."],
    faq: [{ q: "What is BQP?", a: "The set of problems a quantum computer can solve efficiently with small error probability." }],
    related: [
      { label: "Quantum complexity theory", href: "/learn/quantum-complexity-theory" },
      { label: "Grover’s algorithm", href: "/algorithms/grovers-algorithm" },
    ],
    relatedPeople: ["david-deutsch", "gilles-brassard", "scott-aaronson"],
    reviewed: R,
  },
  {
    slug: "seth-lloyd",
    name: "Seth Lloyd",
    born: "1960",
    nationality: "American",
    field: "Mechanical engineering and quantum information",
    affiliations: ["Massachusetts Institute of Technology"],
    era: "algorithms",
    shortBio: "MIT professor who proved that quantum computers can simulate local quantum systems efficiently and proposed early realistic designs.",
    whyTheyMatter:
      "Feynman’s 1981 claim that a quantum computer could simulate nature was an intuition. Lloyd’s 1996 paper gave the proof for systems with local interactions, which put quantum simulation on solid footing and made it the most credible early application.",
    life: [
      { year: "1993", event: "Publishes a proposal for a potentially realisable quantum computer in Science." },
      { year: "1996", event: "Publishes “Universal quantum simulators” in Science." },
      { year: "2006", event: "Publishes the book Programming the Universe." },
      { year: "2013–2014", event: "With Mohseni and Rebentrost, proposes quantum algorithms for principal component analysis and related machine learning tasks." },
    ],
    story: [
      {
        heading: "Making simulation rigorous",
        paras: [
          "Lloyd showed that a quantum computer can reproduce the dynamics of any system whose interactions are local, using a Trotter-style decomposition into small gate steps. The cost grows polynomially with system size, whereas classical simulation grows exponentially in general. This is the theoretical basis for chemistry and materials applications.",
        ],
      },
      {
        heading: "Wider ideas",
        paras: [
          "Lloyd has also written about the universe as a computation and about quantum machine learning. The machine learning proposals have since faced scrutiny, notably through classical “dequantization” results by Ewin Tang, which is a good example of how claims get refined.",
        ],
      },
    ],
    keyContributions: [
      { title: "Universal quantum simulators", year: "1996", description: "Proved efficient simulation of local quantum systems." },
      { title: "Early realistic quantum computer proposal", year: "1993", description: "Described a scheme using arrays of coupled quantum systems." },
      { title: "Quantum algorithms for machine learning", year: "2013–2014", description: "Proposed speedups for linear algebra tasks under strong assumptions." },
    ],
    publications: [
      { title: "Universal quantum simulators", year: "1996", venue: "Science 273" },
    ],
    legacy: ["Hamiltonian simulation is a core subroutine in most quantum chemistry and materials roadmaps."],
    faq: [{ q: "What does Lloyd’s 1996 paper prove?", a: "That quantum computers can efficiently simulate systems with local interactions." }],
    related: [
      { label: "Quantum simulation deep dive", href: "/learn/quantum-simulation-deep-dive" },
      { label: "Quantum vs AI", href: "/quantum-vs-ai" },
    ],
    relatedPeople: ["richard-feynman", "scott-aaronson"],
    reviewed: R,
  },
  {
    slug: "daniel-gottesman",
    name: "Daniel Gottesman",
    nationality: "American",
    field: "Quantum error correction and fault tolerance",
    affiliations: ["Perimeter Institute for Theoretical Physics", "University of Maryland"],
    era: "algorithms",
    shortBio: "Theorist who created the stabilizer formalism that underlies almost all quantum error-correcting codes.",
    whyTheyMatter:
      "The stabilizer formalism describes quantum codes with simple group theory instead of huge matrices. It makes codes like the surface code easy to design, analyse and simulate, and it underlies how researchers think about fault tolerance.",
    life: [
      { year: "1997", event: "Completes a PhD at Caltech under John Preskill, introducing the stabilizer formalism." },
      { year: "1998", event: "States the Gottesman–Knill theorem on efficient classical simulation of stabilizer circuits." },
      { year: "1999", event: "With Isaac Chuang, shows how teleportation can be used to build universal quantum computation." },
      { year: "2001", event: "With Kitaev and Preskill, introduces the GKP code." },
    ],
    story: [
      {
        heading: "Stabilizers",
        paras: [
          "A stabilizer code is defined by a set of commuting Pauli operators that leave encoded states unchanged. Errors are detected by measuring these operators, without learning the encoded information. The Gottesman–Knill theorem shows that circuits made only of certain gates (Clifford gates) with stabilizer states can be simulated efficiently on classical computers, which explains why universal quantum computing needs additional non-Clifford resources.",
        ],
      },
      {
        heading: "Gates by teleportation",
        paras: [
          "Gottesman and Chuang showed that gate teleportation lets one apply operations indirectly, which reduces the fault-tolerance burden. The GKP code, encoding a qubit in an oscillator, is now being explored on photonic and superconducting platforms.",
        ],
      },
    ],
    keyContributions: [
      { title: "Stabilizer formalism", year: "1997", description: "A compact group-theoretic description of quantum codes." },
      { title: "Gottesman–Knill theorem", year: "1998", description: "Clifford circuits are efficiently classically simulable." },
      { title: "Gate teleportation", year: "1999", description: "With Chuang, showed universal computation using teleportation and single-qubit operations." },
      { title: "GKP code", year: "2001", description: "Encodes a qubit in the phase space of an oscillator." },
    ],
    publications: [
      { title: "Stabilizer codes and quantum error correction", year: "1997", venue: "PhD thesis, Caltech", url: "https://arxiv.org/abs/quant-ph/9705052" },
      { title: "Demonstrating the viability of universal quantum computation using teleportation and single-qubit operations (with I. Chuang)", year: "1999", venue: "Nature 402", url: "https://arxiv.org/abs/quant-ph/9908010" },
    ],
    legacy: ["Fault-tolerance papers still start from the stabilizer picture."],
    faq: [{ q: "Why are Clifford circuits easy to simulate classically?", a: "The Gottesman–Knill theorem shows their state can be tracked with a small amount of classical data." }],
    related: [
      { label: "Quantum error correction", href: "/learn/quantum-error-correction" },
      { label: "Surface code", href: "/dictionary/surface-code" },
    ],
    relatedPeople: ["john-preskill", "alexei-kitaev", "peter-shor"],
    reviewed: R,
  },
  {
    slug: "dorit-aharonov",
    name: "Dorit Aharonov",
    nationality: "Israeli",
    field: "Quantum computer science",
    affiliations: ["Hebrew University of Jerusalem"],
    era: "algorithms",
    shortBio: "Computer scientist who co-proved the threshold theorem for fault-tolerant quantum computation.",
    whyTheyMatter:
      "The threshold theorem says that if physical error rates are below a constant threshold, arbitrarily long quantum computations can be carried out reliably with a modest overhead. This is the theoretical reason to build quantum computers at all.",
    life: [
      { year: "1996–1999", event: "Develops, with Michael Ben-Or, a fault-tolerance threshold proof; Kitaev and Knill, Laflamme and Zurek reach similar results independently." },
      { year: "2006", event: "With Jones and Landau, gives a quantum algorithm for approximating the Jones polynomial." },
      { year: "2010s", event: "Works on verification of quantum computation and quantum Hamiltonian complexity." },
    ],
    story: [
      {
        heading: "The threshold theorem",
        paras: [
          "Aharonov and Ben-Or, working from Shor’s fault-tolerance ideas, proved that errors can be suppressed by concatenating codes, provided the physical error rate is below a threshold. The proofs assume specific noise models, so experiments aim to meet those conditions. Estimates of the threshold vary with the code and the assumptions, and surface codes are attractive because their thresholds are high, around one per cent in common models.",
        ],
      },
      {
        heading: "Other work",
        paras: [
          "She also helped develop quantum walks and adiabatic computation, and she studies how to check that a quantum computer is doing what it claims, a question that grows in importance as devices exceed classical simulation.",
        ],
      },
    ],
    keyContributions: [
      { title: "Threshold theorem", year: "1996–1999", description: "Proved with Ben-Or that fault-tolerant quantum computation is possible below a noise threshold." },
      { title: "Jones polynomial algorithm", year: "2006", description: "With Jones and Landau, an efficient quantum algorithm for a problem from knot theory." },
    ],
    publications: [
      { title: "Fault-tolerant quantum computation with constant error rate (with M. Ben-Or)", year: "2008", venue: "SIAM Journal on Computing 38 (STOC 1997)", url: "https://arxiv.org/abs/quant-ph/9906129" },
    ],
    legacy: ["Every claim that large quantum computers are feasible relies on this theorem."],
    faq: [{ q: "Does the threshold theorem mean errors no longer matter?", a: "No. It shows that errors can be managed if they are small enough, at a large cost in qubits." }],
    related: [
      { label: "Path to fault tolerance", href: "/learn/path-to-fault-tolerance" },
      { label: "Fault tolerance", href: "/dictionary/fault-tolerance" },
    ],
    relatedPeople: ["peter-shor", "alexei-kitaev", "daniel-gottesman"],
    reviewed: R,
  },
  {
    slug: "john-clauser",
    name: "John Clauser",
    born: "1942",
    nationality: "American",
    field: "Experimental physics",
    affiliations: ["University of California, Berkeley", "Lawrence Livermore National Laboratory"],
    era: "experiments",
    shortBio: "Experimental physicist who devised the CHSH inequality and ran the first test of Bell’s theorem.",
    whyTheyMatter:
      "Bell’s inequality in its original form was hard to test. Clauser and colleagues rewrote it in a form that could be measured and carried out the first experiment in 1972, showing that nature violates the limit.",
    life: [
      { year: "1969", event: "With Horne, Shimony and Holt, publishes the CHSH inequality." },
      { year: "1972", event: "With Stuart Freedman, performs the first experimental test of a Bell inequality at Berkeley." },
      { year: "2022", event: "Shares the Nobel Prize in Physics with Alain Aspect and Anton Zeilinger." },
    ],
    story: [
      {
        heading: "Making the test possible",
        paras: [
          "Clauser read Bell’s paper as a graduate student and wrote to Bell, who encouraged the effort. The CHSH form needs only polarisation measurements at a few angles on photon pairs from an atomic source. Freedman and Clauser’s result favoured quantum mechanics over local hidden variables, although later experiments tightened the loopholes. Clauser later worked in other areas and has taken positions on climate science that are not accepted by mainstream researchers; this page is about his physics.",
        ],
      },
    ],
    keyContributions: [
      { title: "CHSH inequality", year: "1969", description: "A testable version of Bell’s inequality." },
      { title: "First Bell test", year: "1972", description: "With Freedman, showed a violation of a Bell-type inequality." },
    ],
    honors: [{ year: "2022", name: "Nobel Prize in Physics (shared)" }],
    publications: [
      { title: "Proposed experiment to test local hidden-variable theories (with Horne, Shimony, Holt)", year: "1969", venue: "Physical Review Letters 23" },
      { title: "Experimental test of local hidden-variable theories (with Freedman)", year: "1972", venue: "Physical Review Letters 28" },
    ],
    legacy: ["Modern Bell tests, used for random-number certification, follow the CHSH design."],
    faq: [{ q: "What is the CHSH inequality?", a: "A bound on correlations between two distant measurements that local hidden-variable theories cannot exceed; quantum mechanics reaches about 2.83 against a classical limit of 2." }],
    related: [{ label: "Entanglement", href: "/dictionary/entanglement" }, { label: "Entanglement visualiser", href: "/entanglement-visualizer" }],
    relatedPeople: ["john-bell", "alain-aspect", "anton-zeilinger"],
    reviewed: R,
  },
  {
    slug: "alain-aspect",
    name: "Alain Aspect",
    born: "1947",
    nationality: "French",
    field: "Atomic and optical physics",
    affiliations: ["Institut d’Optique", "Université Paris-Saclay", "École Polytechnique"],
    era: "experiments",
    shortBio: "French physicist whose 1982 experiments gave the most convincing early evidence that Bell’s inequalities are violated.",
    whyTheyMatter:
      "Aspect’s experiments changed the analysers while photons were in flight, closing an important loophole in earlier tests and persuading many physicists that entanglement is real in the strong sense Bell described.",
    life: [
      { year: "1981–1982", event: "Performs a series of Bell-test experiments at Orsay, including one with rapidly switched polarisers." },
      { year: "2022", event: "Shares the Nobel Prize in Physics with Clauser and Zeilinger." },
    ],
    story: [
      {
        heading: "Closing the locality gap",
        paras: [
          "Earlier tests left open the possibility that detector settings were somehow communicated between the two sides. Aspect’s team switched the polarisation settings so fast that no light-speed signal could connect them during a measurement. The results violated Bell’s inequality by many standard deviations. Later experiments, including the 2015 loophole-free tests, closed the other gaps. Aspect also worked later on cold atoms and Anderson localisation.",
        ],
      },
    ],
    keyContributions: [
      { title: "Bell tests with switched analysers", year: "1982", description: "Showed a clear violation of Bell inequalities with time-varying settings." },
    ],
    honors: [{ year: "2022", name: "Nobel Prize in Physics (shared)" }],
    publications: [
      { title: "Experimental test of Bell’s inequalities using time-varying analyzers", year: "1982", venue: "Physical Review Letters 49" },
    ],
    legacy: ["His experiment is the standard reference when explaining why local hidden variables are ruled out."],
    faq: [{ q: "Was the Aspect experiment loophole-free?", a: "No. It closed the locality loophole in practice, but detector efficiency and other loopholes were closed in later experiments." }],
    related: [{ label: "Entanglement", href: "/dictionary/entanglement" }, { label: "E91 protocol", href: "/algorithms/e91-protocol" }],
    relatedPeople: ["john-bell", "john-clauser", "anton-zeilinger"],
    reviewed: R,
  },
  {
    slug: "anton-zeilinger",
    name: "Anton Zeilinger",
    born: "1945",
    birthplace: "Ried im Innkreis, Austria",
    nationality: "Austrian",
    field: "Experimental quantum physics",
    affiliations: ["University of Vienna", "Austrian Academy of Sciences"],
    era: "experiments",
    shortBio: "Austrian physicist who led the first experimental quantum teleportation and pushed entanglement into long-distance communication.",
    whyTheyMatter:
      "Zeilinger’s group turned quantum information protocols into experiments: teleportation, entanglement swapping, entangled-photon cryptography and satellite links. His work shows that ideas from theory can be realised in the laboratory and in space.",
    life: [
      { year: "1997", event: "His group reports the first experimental quantum teleportation of a photon state." },
      { year: "2004", event: "Entanglement-based quantum cryptography is demonstrated across the Danube in Vienna." },
      { year: "2017", event: "Collaborates with Pan Jianwei’s team on satellite-based entanglement and quantum communication experiments using China’s Micius satellite." },
      { year: "2022", event: "Shares the Nobel Prize in Physics with Aspect and Clauser." },
    ],
    story: [
      {
        heading: "From neutrons to photons",
        paras: [
          "Zeilinger began with neutron interferometry and moved to entangled photons. He studied multi-particle entanglement such as GHZ states, which provide even sharper conflicts with local hidden variables. The 1997 teleportation experiment, by Bouwmeester and colleagues in his group, was among the first to realise the protocol proposed in 1993, and an Innsbruck group reported teleportation at almost the same time.",
        ],
      },
      {
        heading: "Quantum communication at scale",
        paras: [
          "Later experiments sent entangled photons over free-space links of more than a hundred kilometres between Canary Islands and, with the Micius satellite, over distances of more than a thousand kilometres. These are early steps toward a quantum internet.",
        ],
      },
    ],
    keyContributions: [
      { title: "First quantum teleportation experiment", year: "1997", description: "Experimental realisation of teleporting a photon’s state." },
      { title: "GHZ-state experiments", year: "1999", description: "Tested multi-particle entanglement." },
      { title: "Long-distance entanglement", year: "2000s–2017", description: "Free-space and satellite links for quantum communication." },
    ],
    honors: [{ year: "2022", name: "Nobel Prize in Physics (shared)" }],
    publications: [
      { title: "Experimental quantum teleportation (Bouwmeester et al.)", year: "1997", venue: "Nature 390" },
    ],
    legacy: ["Satellite quantum communication projects in Europe and Asia build on his experiments."],
    faq: [{ q: "Did the 1997 experiment teleport a person?", a: "No. It transferred the quantum state of a single photon." }],
    related: [{ label: "Quantum teleportation lesson", href: "/learn/quantum-teleportation-lesson" }, { label: "Quantum repeater", href: "/dictionary/quantum-repeater" }],
    relatedPeople: ["john-bell", "alain-aspect", "charles-bennett"],
    reviewed: R,
  },
  {
    slug: "scott-aaronson",
    name: "Scott Aaronson",
    born: "1981",
    nationality: "American",
    field: "Theoretical computer science",
    affiliations: ["University of Texas at Austin"],
    era: "modern",
    shortBio: "Complexity theorist and widely read blogger who proposed BosonSampling and explains what quantum computers can and cannot do.",
    whyTheyMatter:
      "Aaronson’s research and writing give a rigorous check on hype. He has shown which tasks give evidence of quantum advantage and has repeatedly clarified popular misconceptions, such as the idea that quantum computers try every answer at once.",
    life: [
      { year: "2011", event: "With Alex Arkhipov, proposes BosonSampling, a task suited to photonic devices." },
      { year: "2013", event: "Publishes the book Quantum Computing since Democritus." },
      { year: "2019", event: "Contributes theory behind certified randomness proposals and comments on Google’s supremacy experiment." },
    ],
    story: [
      {
        heading: "Complexity theory for the quantum age",
        paras: [
          "Aaronson studies which problems quantum computers can solve efficiently and which they cannot. BosonSampling gave evidence that even non-universal photonic devices could perform tasks that are hard to simulate classically, which influenced later supremacy experiments. Through his blog, Shtetl-Optimized, he explains claims in plain language and sorts hype from substance.",
        ],
      },
    ],
    keyContributions: [
      { title: "BosonSampling", year: "2011", description: "A sampling task believed hard for classical computers, suited to photonics." },
      { title: "Public explanation of quantum computing", year: "2000s–present", description: "Clear correction of common misconceptions through writing and teaching." },
    ],
    publications: [
      { title: "The computational complexity of linear optics (with A. Arkhipov)", year: "2011", venue: "STOC 2011; Theory of Computing 9 (2013)", url: "https://arxiv.org/abs/1011.3245" },
    ],
    legacy: ["His rule of thumb: ask what a quantum speedup requires, and what classical algorithms have been ruled out."],
    misconceptions: [{ myth: "Quantum computers try all answers at once.", fact: "Superposition does not let you read out every answer. Interference must be arranged so the right answer becomes likely." }],
    faq: [{ q: "What is BosonSampling?", a: "A task of sampling from the output of identical photons passing through an optical network, believed hard for classical computers." }],
    related: [{ label: "Quantum vs classical computing", href: "/quantum-vs-classical" }, { label: "Quantum supremacy", href: "/dictionary/quantum-supremacy" }],
    relatedPeople: ["john-preskill", "umesh-vazirani", "seth-lloyd"],
    reviewed: R,
  },
];
