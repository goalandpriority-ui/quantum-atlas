import { morePeople } from "./peopleMore";
import { profilePeople } from "./peopleProfiles";

export type PersonTable = { caption: string; head: string[]; rows: string[][] };

/** A source the writer actually opened, with a note on what was checked there. */
export type PersonSource = { title: string; url: string; note: string };

export type PersonEra = "foundations" | "algorithms" | "experiments" | "modern";

export type Person = {
  slug: string;
  name: string;
  born?: string;
  died?: string;
  birthplace?: string;
  nationality: string;
  field: string;
  affiliations: string[];
  era: PersonEra;
  shortBio: string;
  whyTheyMatter: string;
  life: { year: string; event: string }[];
  story: {
    heading: string;
    paras: string[];
    /** Optional table of real numbers shown after the paragraphs. */
    table?: PersonTable;
    /** Optional worked example, step by step, shown after the paragraphs. */
    worked?: { title: string; steps: string[] };
  }[];
  keyContributions: { title: string; year: string; description: string }[];
  honors?: { year: string; name: string }[];
  publications?: { title: string; year: string; venue: string; url?: string }[];
  legacy: string[];
  misconceptions?: { myth: string; fact: string }[];
  faq: { q: string; a: string }[];
  famousQuote?: { text: string; source: string };
  related: { label: string; href: string }[];
  relatedPeople: string[];
  reviewed: string;
  /** Pages opened while writing; shown as "Sources we checked". */
  sources?: PersonSource[];
};

export const PEOPLE_REVIEWED = "November 2026";

export const eraInfo: Record<PersonEra, { label: string; blurb: string }> = {
  foundations: {
    label: "Foundations (1960s to 1980s)",
    blurb: "Physicists and information theorists who asked whether nature could compute, and what quantum mechanics really says about reality. Almost none of this work had an obvious application when it was done.",
  },
  algorithms: {
    label: "Algorithms and theory (1990s)",
    blurb: "The decade when quantum computing became a serious field. Algorithms with real advantages, error correction and fault tolerance showed that the idea was worth building.",
  },
  experiments: {
    label: "Experiments and hardware",
    blurb: "The experimentalists who tested entanglement, controlled single quantum systems and built the first working devices.",
  },
  modern: {
    label: "Modern era",
    blurb: "People who named the current era, examined the claims and keep the field honest about what is proven.",
  },
};

const corePeople: Person[] = [
  {
    slug: "richard-feynman",
    name: "Richard Feynman",
    born: "1918",
    died: "1988",
    birthplace: "New York City, United States",
    nationality: "American",
    field: "Theoretical physics",
    affiliations: ["Princeton University", "Los Alamos National Laboratory", "Cornell University", "California Institute of Technology"],
    era: "foundations",
    shortBio: "Nobel Prize–winning physicist whose 1981 talk on simulating physics with computers is widely seen as the starting point of quantum computing.",
    whyTheyMatter:
      "Feynman did not build a quantum computer or an algorithm. He asked the question that started the field: can a classical computer efficiently simulate nature, which is quantum mechanical, and if not, should we build computers out of quantum parts? Quantum chemistry on quantum hardware, variational algorithms and analogue quantum simulators all trace back to that question.",
    life: [
      { year: "1918", event: "Born in New York City and raised in Far Rockaway, Queens." },
      { year: "1939", event: "Graduates from MIT with a bachelor’s degree in physics." },
      { year: "1942", event: "Completes a PhD at Princeton under John Archibald Wheeler, with a thesis on a least-action approach to quantum mechanics." },
      { year: "1943–1945", event: "Works on the Manhattan Project at Los Alamos." },
      { year: "1948–1949", event: "Develops the path-integral formulation of quantum mechanics and, with Feynman diagrams, a new way to calculate in quantum electrodynamics." },
      { year: "1950", event: "Joins the California Institute of Technology, where he stays for the rest of his career." },
      { year: "1959", event: "Gives the lecture “There’s Plenty of Room at the Bottom”, often cited as an early vision of nanotechnology." },
      { year: "1965", event: "Shares the Nobel Prize in Physics with Julian Schwinger and Sin-Itiro Tomonaga." },
      { year: "1981", event: "Gives the keynote at the First Conference on the Physics of Computation at MIT, arguing for quantum computers." },
      { year: "1982", event: "The talk is published as “Simulating Physics with Computers”." },
      { year: "1986", event: "Serves on the commission investigating the Challenger accident." },
      { year: "1988", event: "Dies in Los Angeles on 15 February." },
    ],
    story: [
      {
        heading: "Early life and education",
        paras: [
          "Richard Feynman grew up in New York and showed an early talent for mathematics and for repairing radios. He studied physics at MIT, then went to Princeton for graduate work, where he worked with John Wheeler. Their collaboration produced an unusual idea: reformulating quantum mechanics without relying on the usual wave function, by adding up contributions from every possible path a particle might take.",
        ],
      },
      {
        heading: "From the bomb to the Nobel Prize",
        paras: [
          "During the Second World War he joined the Manhattan Project at Los Alamos, where he became a group leader in the theoretical division while still in his twenties. After the war he moved to Cornell and then, in 1950, to Caltech. In the late 1940s, he and others solved the problem of making quantum electrodynamics give finite, accurate answers. Feynman’s contribution included the diagrams that now bear his name, a compact visual language for calculating how particles interact. The work earned him the 1965 Nobel Prize in Physics, shared with Schwinger and Tomonaga.",
        ],
      },
      {
        heading: "The 1981 talk",
        paras: [
          "In May 1981, IBM and MIT hosted a conference on the physics of computation. Feynman’s keynote asked a question that sounds simple. Could a classical computer simulate physics exactly? His answer was that it could not do so efficiently for quantum systems, because the number of quantities to track grows exponentially with the size of the system. He then suggested the way out: build a computer that itself obeys quantum mechanics.",
          "The talk is also remembered for its blunt line that nature is not classical and that a simulation of nature had better be quantum mechanical. He did not provide a design or an algorithm, and he was candid that the problem looked hard. What he supplied was the motivation. Decades later, simulating molecules and materials remains the application most researchers regard as the most credible early use of fault-tolerant quantum computers.",
        ],
      },
      {
        heading: "Later years",
        paras: [
          "Feynman went on to teach a course on the physics of computation at Caltech in the mid-1980s and wrote about quantum mechanical computers, including a 1985 article on the subject. He also became widely known outside physics through his lectures, books and his role in the 1986 Challenger investigation. He died of cancer in 1988, before the first quantum algorithms were discovered.",
        ],
      },
    ],
    keyContributions: [
      { title: "Simulating Physics with Computers", year: "1981–1982", description: "Argued that classical computers cannot efficiently simulate quantum systems and proposed quantum computers as the remedy, founding the motivation for the whole field." },
      { title: "Path-integral formulation of quantum mechanics", year: "1948", description: "Recast quantum mechanics as a sum over possible histories. The idea of combining many paths, with amplitudes that add or cancel, is close in spirit to quantum interference in algorithms." },
      { title: "Feynman diagrams and quantum electrodynamics", year: "1948–1949", description: "Created a visual calculus for particle interactions, making quantum field calculations tractable." },
      { title: "Quantum mechanical computers", year: "1985", description: "Described how a computer could be built from quantum components, including simple reversible gates, extending his 1981 vision." },
    ],
    honors: [
      { year: "1965", name: "Nobel Prize in Physics (shared)" },
      { year: "1954", name: "Albert Einstein Award" },
      { year: "1962", name: "E. O. Lawrence Award" },
    ],
    publications: [
      { title: "Simulating physics with computers", year: "1982", venue: "International Journal of Theoretical Physics 21" },
      { title: "Space-time approach to non-relativistic quantum mechanics", year: "1948", venue: "Reviews of Modern Physics 20" },
      { title: "Quantum mechanical computers", year: "1985", venue: "Optics News 11 (reprinted in Foundations of Physics 16, 1986)" },
    ],
    legacy: [
      "Every quantum chemistry roadmap, from variational algorithms on today’s noisy devices to planned fault-tolerant simulations, starts from the problem he identified. Analogue quantum simulators with cold atoms and trapped ions are, in effect, attempts to follow his suggestion directly.",
      "His influence also lies in tone: he insisted on stating plainly what is not known. That habit is worth keeping when reading quantum computing claims today.",
    ],
    misconceptions: [
      { myth: "Feynman invented the quantum computer.", fact: "He proposed the need for one. The first formal model of a universal quantum computer came from David Deutsch in 1985, and early quantum mechanical models of computation date to Paul Benioff in 1980." },
      { myth: "The 1981 lecture gave a design for quantum hardware.", fact: "It described a motivation and some principles. It did not present a practical architecture or an algorithm." },
    ],
    faq: [
      { q: "What did Feynman actually say about quantum computers?", a: "That simulating quantum physics on a classical computer takes exponentially growing resources, and that a computer built from quantum elements could avoid that growth." },
      { q: "Did Feynman win the Nobel Prize for quantum computing?", a: "No. His 1965 Nobel Prize was for work on quantum electrodynamics. His quantum computing ideas came later." },
      { q: "Where can I read his 1981 talk?", a: "It was published in the International Journal of Theoretical Physics in 1982 under the title Simulating Physics with Computers." },
    ],
    famousQuote: { text: "Nature isn't classical, dammit, and if you want to make a simulation of nature, you'd better make it quantum mechanical.", source: "Closing remarks of the 1981 talk, published 1982" },
    related: [
      { label: "Quantum simulation deep dive", href: "/learn/quantum-simulation-deep-dive" },
      { label: "VQE algorithm", href: "/algorithms/vqe" },
      { label: "Quantum chemistry simulation", href: "/dictionary/quantum-chemistry-simulation" },
      { label: "Quantum vs classical computing", href: "/quantum-vs-classical" },
    ],
    relatedPeople: ["david-deutsch", "paul-benioff", "rolf-landauer", "seth-lloyd"],
    reviewed: PEOPLE_REVIEWED,
  },
  {
    slug: "david-deutsch",
    name: "David Deutsch",
    born: "1953",
    birthplace: "Haifa, Israel",
    nationality: "British",
    field: "Physics and computer science",
    affiliations: ["University of Oxford (Centre for Quantum Computation)"],
    era: "foundations",
    shortBio: "Oxford physicist who defined the universal quantum computer in 1985 and gave the first quantum algorithm with a provable advantage.",
    whyTheyMatter:
      "Feynman supplied the motivation, and Deutsch supplied the theory. His 1985 paper defined a quantum analogue of the Turing machine, argued that physics itself sets what is computable, and showed with a small example that quantum computers can do something classical ones cannot do with the same number of queries.",
    life: [
      { year: "1953", event: "Born in Haifa, Israel, and raised in England." },
      { year: "1970s", event: "Studies at Oxford and works on quantum field theory in curved spacetime, with later research at Texas and Oxford." },
      { year: "1985", event: "Publishes “Quantum theory, the Church–Turing principle and the universal quantum computer”." },
      { year: "1989", event: "Introduces the quantum circuit model, which became the standard way to describe quantum algorithms." },
      { year: "1992", event: "With Richard Jozsa, publishes the Deutsch–Jozsa algorithm." },
      { year: "1997", event: "Publishes The Fabric of Reality, setting out his view of quantum theory and computation." },
      { year: "2011", event: "Publishes The Beginning of Infinity." },
      { year: "2023", event: "Shares the Breakthrough Prize in Fundamental Physics with Charles Bennett, Gilles Brassard and Peter Shor." },
    ],
    story: [
      {
        heading: "A physicist drawn to computation",
        paras: [
          "Deutsch worked on quantum field theory before turning his attention to a deeper question: what physical laws determine what can be computed? The Church–Turing thesis in computer science says that anything computable can be computed by a Turing machine. Deutsch noticed that this claim is really about physics, because computers are physical objects. If the world is quantum mechanical, the right model of computation should be quantum mechanical too.",
        ],
      },
      {
        heading: "The 1985 paper",
        paras: [
          "In his 1985 paper he defined a universal quantum computer and argued that it could simulate any finite physical system. He also described a simple problem where a quantum computer needs one function evaluation while a classical deterministic computer needs two. The problem has no practical use, but it was the first demonstration of a quantum advantage in principle. The 1992 Deutsch–Jozsa algorithm generalised it to larger inputs.",
          "In 1989 he introduced quantum circuits, the picture of qubits and gates that textbooks and software kits still use. Without that language, programming a quantum computer in the way we do today would be much harder to describe.",
        ],
      },
      {
        heading: "Interpretation and ideas",
        paras: [
          "Deutsch is a prominent supporter of the many-worlds interpretation of quantum mechanics and has argued that quantum computation supports it. Many physicists accept the mathematics of quantum computing without agreeing with that interpretation, and the algorithms work identically under every mainstream interpretation. He has also developed constructor theory, a proposal to reformulate physics in terms of which transformations are possible.",
        ],
      },
    ],
    keyContributions: [
      { title: "The universal quantum computer", year: "1985", description: "Defined a quantum Turing machine and argued that a universal quantum computer could simulate any finite physical system." },
      { title: "Deutsch’s algorithm", year: "1985", description: "The first quantum algorithm with a provable advantage: it decides a property of a function with one query where a classical deterministic method needs two." },
      { title: "Quantum circuit model", year: "1989", description: "Introduced the circuit picture of quantum computation, with qubits as wires and gates as operations." },
      { title: "Deutsch–Jozsa algorithm", year: "1992", description: "With Richard Jozsa, generalised the first algorithm to an exponential gap in queries over deterministic classical methods." },
    ],
    honors: [
      { year: "1998", name: "Institute of Physics Paul Dirac Medal and Prize" },
      { year: "2017", name: "Dirac Medal of the International Centre for Theoretical Physics (shared)" },
      { year: "2023", name: "Breakthrough Prize in Fundamental Physics (shared)" },
    ],
    publications: [
      { title: "Quantum theory, the Church–Turing principle and the universal quantum computer", year: "1985", venue: "Proceedings of the Royal Society A 400" },
      { title: "Quantum computational networks", year: "1989", venue: "Proceedings of the Royal Society A 425" },
      { title: "Rapid solution of problems by quantum computation (with Richard Jozsa)", year: "1992", venue: "Proceedings of the Royal Society A 439" },
    ],
    legacy: [
      "The circuit model, the idea that physics defines computation and the notion of quantum advantage all appear in his early work. The complexity classes and gate-based thinking in modern textbooks follow directly from the framework he set out.",
    ],
    misconceptions: [
      { myth: "Deutsch’s algorithm is useful for real problems.", fact: "It is a teaching example. Its importance is conceptual: it shows a separation between quantum and classical query complexity." },
      { myth: "Quantum computing requires believing in many worlds.", fact: "The mathematics and the engineering do not depend on the interpretation. Deutsch’s view is one position among several." },
    ],
    faq: [
      { q: "What is the Deutsch–Jozsa algorithm?", a: "An algorithm that tells whether a function is constant or balanced with a single query, where a deterministic classical algorithm may need exponentially many." },
      { q: "Who invented quantum circuits?", a: "Deutsch introduced the quantum circuit model in 1989." },
    ],
    related: [
      { label: "Deutsch–Jozsa algorithm", href: "/algorithms/deutsch-jozsa" },
      { label: "Quantum circuit", href: "/dictionary/quantum-circuit" },
      { label: "Quantum complexity theory", href: "/learn/quantum-complexity-theory" },
      { label: "Reading a circuit diagram", href: "/learn/reading-a-quantum-circuit-diagram" },
    ],
    relatedPeople: ["richard-feynman", "paul-benioff", "peter-shor", "umesh-vazirani"],
    reviewed: PEOPLE_REVIEWED,
  },
  {
    slug: "peter-shor",
    name: "Peter Shor",
    born: "1959",
    birthplace: "New York City, United States",
    nationality: "American",
    field: "Mathematics and computer science",
    affiliations: ["AT&T Bell Laboratories", "Massachusetts Institute of Technology"],
    era: "algorithms",
    shortBio: "MIT mathematician who in 1994 found the quantum algorithm for factoring that turned quantum computing into a matter of global security.",
    whyTheyMatter:
      "Before Shor’s algorithm, quantum computing was an intriguing idea with few visible uses. After it, governments and companies took the field seriously, because the algorithm shows that a large quantum computer would break the public-key cryptography that protects much of the internet. He also showed that quantum errors can be corrected, which answered the strongest objection to the whole idea.",
    life: [
      { year: "1959", event: "Born in New York City." },
      { year: "1981", event: "Earns a bachelor’s degree in mathematics from Caltech." },
      { year: "1985", event: "Completes a PhD in applied mathematics at MIT." },
      { year: "1986", event: "Joins AT&T Bell Laboratories." },
      { year: "1994", event: "Presents his factoring and discrete logarithm algorithms for quantum computers." },
      { year: "1995", event: "Publishes the first quantum error-correcting code." },
      { year: "1996", event: "Publishes work on fault-tolerant quantum computation." },
      { year: "1998–1999", event: "Receives the Nevanlinna Prize, then the Gödel Prize, and a MacArthur Fellowship." },
      { year: "2003", event: "Moves to MIT as a professor of applied mathematics." },
      { year: "2023", event: "Shares the Breakthrough Prize in Fundamental Physics." },
    ],
    story: [
      {
        heading: "Training in mathematics",
        paras: [
          "Shor studied mathematics at Caltech, then completed a PhD at MIT in applied mathematics, working on combinatorial and algorithmic questions. At Bell Labs he worked in a group where computer scientists and physicists were interested in new models of computation. That setting mattered: Bell Labs was also where Lov Grover would later work, and where the transistor and information theory had been born.",
        ],
      },
      {
        heading: "The factoring algorithm",
        paras: [
          "In the early 1990s there was growing evidence that quantum computers could solve certain problems faster, including Daniel Simon’s 1994 work on a problem about hidden periodicity. Shor saw how to turn that kind of periodicity into a way of finding the period of a function used in factoring. The key step is the quantum Fourier transform, which lets interference reveal the period.",
          "He presented the algorithms in 1994 and published a full version in 1997. The result implied that factoring large numbers, believed to be hard for classical computers, would be efficient on a sufficiently large quantum computer. The same approach breaks the discrete logarithm problem, which covers elliptic curve cryptography as well.",
        ],
      },
      {
        heading: "Errors can be corrected",
        paras: [
          "Many physicists doubted that quantum computers could ever work, because quantum states are fragile and cannot be copied. In 1995 Shor published a scheme that encodes one qubit into nine and can correct an arbitrary error on any one of them. Independent work by Andrew Steane and later by Calderbank, Shor and others built a theory of quantum codes. In 1996 Shor also showed how to perform computation on encoded data without spreading errors, part of the foundation for fault tolerance. Together these results turned a seemingly fatal obstacle into an engineering problem.",
        ],
      },
    ],
    keyContributions: [
      { title: "Shor’s algorithm", year: "1994", description: "A polynomial-time quantum algorithm for integer factoring and discrete logarithms, with a superpolynomial advantage over the best known classical methods." },
      { title: "The nine-qubit code", year: "1995", description: "The first quantum error-correcting code, proving that quantum information can be protected from errors." },
      { title: "Fault-tolerant quantum computation", year: "1996", description: "Showed how to compute on encoded qubits so that errors do not spread uncontrollably, a step toward the threshold theorem." },
      { title: "CSS codes", year: "1996", description: "With Robert Calderbank, helped establish a broad family of quantum codes built from classical ones." },
    ],
    honors: [
      { year: "1998", name: "Rolf Nevanlinna Prize" },
      { year: "1999", name: "Gödel Prize (shared) and MacArthur Fellowship" },
      { year: "2023", name: "Breakthrough Prize in Fundamental Physics (shared)" },
    ],
    publications: [
      { title: "Polynomial-time algorithms for prime factorization and discrete logarithms on a quantum computer", year: "1997", venue: "SIAM Journal on Computing 26", url: "https://arxiv.org/abs/quant-ph/9508027" },
      { title: "Scheme for reducing decoherence in quantum computer memory", year: "1995", venue: "Physical Review A 52" },
      { title: "Fault-tolerant quantum computation", year: "1996", venue: "Proceedings of FOCS 1996", url: "https://arxiv.org/abs/quant-ph/9605011" },
    ],
    legacy: [
      "Shor’s algorithm is the reason post-quantum cryptography exists as a global migration effort, and it sets a long-term target for hardware: resource estimates for breaking RSA-2048 have fallen from tens of millions of qubits to under a million in recent analyses, though no machine of that scale exists.",
      "The error-correction work matters just as much. Every roadmap for a useful quantum computer relies on the ideas he and others introduced in the mid-1990s.",
    ],
    misconceptions: [
      { myth: "Shor’s algorithm has already broken RSA.", fact: "Only tiny numbers have been factored with demonstrations of the algorithm. Breaking real keys needs a large error-corrected machine that does not yet exist." },
      { myth: "Shor’s algorithm breaks all encryption.", fact: "It affects public-key schemes based on factoring and discrete logarithms. Symmetric encryption and hash functions are much less affected, and post-quantum schemes are designed to resist it." },
    ],
    faq: [
      { q: "What does Shor’s algorithm do?", a: "It finds the factors of a large integer, and solves discrete logarithms, in polynomial time on a quantum computer." },
      { q: "Is the Shor code the same as Shor’s algorithm?", a: "No. The Shor code is a quantum error-correcting code from 1995. Shor’s algorithm is the factoring algorithm from 1994." },
      { q: "Why does Shor’s algorithm need so many qubits?", a: "Because it needs many error-corrected logical qubits and long circuits, and each logical qubit uses many physical qubits." },
    ],
    related: [
      { label: "Shor’s algorithm", href: "/algorithms/shors-algorithm" },
      { label: "Shor’s algorithm lesson", href: "/learn/shors-algorithm" },
      { label: "Post-quantum cryptography", href: "/dictionary/post-quantum-cryptography" },
      { label: "Quantum vs blockchain", href: "/quantum-vs-blockchain" },
      { label: "Quantum error correction", href: "/learn/quantum-error-correction" },
    ],
    relatedPeople: ["lov-grover", "alexei-kitaev", "daniel-gottesman", "dorit-aharonov"],
    reviewed: PEOPLE_REVIEWED,
  },
  {
    slug: "lov-grover",
    name: "Lov Grover",
    born: "1961",
    nationality: "Indian-American",
    field: "Computer science and engineering",
    affiliations: ["Bell Laboratories"],
    era: "algorithms",
    shortBio: "Bell Labs researcher who in 1996 found the quantum search algorithm that bears his name.",
    whyTheyMatter:
      "Grover’s algorithm gives a quadratic speedup for searching unstructured data, and it is provably the best any quantum algorithm can do for that task. Its core idea, amplitude amplification, shows up inside many other quantum algorithms, from finance to cryptanalysis.",
    life: [
      { year: "1961", event: "Born in India." },
      { year: "1980s", event: "Studies in India and then in the United States, completing a PhD in electrical engineering at Stanford." },
      { year: "1996", event: "Presents “A fast quantum mechanical algorithm for database search” at STOC." },
      { year: "1997", event: "Publishes “Quantum mechanics helps in searching for a needle in a haystack” in Physical Review Letters." },
      { year: "1998", event: "Amplitude amplification is developed more generally by Brassard, Høyer and others." },
    ],
    story: [
      {
        heading: "From Shor’s breakthrough to a second one",
        paras: [
          "After Shor’s 1994 result, many researchers wondered whether quantum computers could help with the huge class of search problems, not just factoring. Grover, working at Bell Labs, found that they could, in a modest but very general way. His algorithm starts with an equal superposition over all possible items, then repeatedly applies two steps: one that flips the sign of the amplitude of the correct item, and another that reflects all amplitudes about their average. Each round increases the amplitude of the target a little, and about the square root of N rounds are enough to make measurement likely to reveal it.",
        ],
      },
      {
        heading: "How strong is the speedup?",
        paras: [
          "Searching N unsorted items classically takes about N/2 checks on average. Grover’s method needs about 0.785 times the square root of N queries. In 1997, Bennett, Bernstein, Brassard and Vazirani proved that no quantum algorithm can do better than order square root of N for this problem, which means Grover’s algorithm is optimal.",
          "A quadratic speedup is smaller than the superpolynomial one from Shor’s algorithm, and practical overheads reduce it further. In realistic estimates, error correction and slow quantum operations mean that Grover-style speedups pay off only for very large problems. Still, the technique is general. It forms the basis of amplitude amplification and amplitude estimation, which in turn underpin proposals for quantum Monte Carlo methods in finance.",
        ],
      },
      {
        heading: "Impact on cryptography",
        paras: [
          "Grover’s algorithm affects symmetric cryptography only mildly. Searching a key space of 2^128 keys takes about 2^64 quantum iterations in theory, which is why guidance for long-term security recommends 256-bit keys for ciphers such as AES. Because the search is hard to parallelise, the real-world cost is higher than this simple count suggests.",
        ],
      },
    ],
    keyContributions: [
      { title: "Grover’s search algorithm", year: "1996", description: "A quantum algorithm that finds a marked item among N in about the square root of N steps, optimal for unstructured search." },
      { title: "Amplitude amplification", year: "1997–2000", description: "The central idea of Grover’s algorithm generalised by Brassard, Høyer, Mosca and Tapp into a tool for boosting the success probability of many quantum algorithms." },
    ],
    publications: [
      { title: "A fast quantum mechanical algorithm for database search", year: "1996", venue: "Proceedings of STOC 1996", url: "https://arxiv.org/abs/quant-ph/9605043" },
      { title: "Quantum mechanics helps in searching for a needle in a haystack", year: "1997", venue: "Physical Review Letters 79", url: "https://arxiv.org/abs/quant-ph/9706033" },
    ],
    legacy: [
      "The algorithm is a staple of every introductory course because it is small enough to run on a few qubits and shows interference at work. The Grover lesson and the interactive builder on this site let you step through it.",
    ],
    misconceptions: [
      { myth: "Grover’s algorithm searches a database in one step.", fact: "It needs about the square root of N steps. It does not make search instant." },
      { myth: "Grover’s algorithm breaks symmetric encryption.", fact: "It reduces the effective strength of a key by about half in theory. Doubling the key length restores the margin." },
    ],
    faq: [
      { q: "Why is Grover’s speedup only quadratic?", a: "Because a proof by Bennett, Bernstein, Brassard and Vazirani shows that no quantum algorithm can search an unstructured space faster than about the square root of N." },
      { q: "Can I run Grover’s algorithm on real hardware?", a: "Yes, for small problems on cloud devices. Large instances need error correction." },
    ],
    related: [
      { label: "Grover’s algorithm", href: "/algorithms/grovers-algorithm" },
      { label: "Grover’s algorithm lesson", href: "/learn/grovers-algorithm" },
      { label: "Build Grover’s algorithm", href: "/grovers-builder" },
      { label: "Quantum vs classical computing", href: "/quantum-vs-classical" },
    ],
    relatedPeople: ["peter-shor", "gilles-brassard", "umesh-vazirani"],
    reviewed: PEOPLE_REVIEWED,
  },
  {
    slug: "john-bell",
    name: "John Bell",
    born: "1928",
    died: "1990",
    birthplace: "Belfast, Northern Ireland",
    nationality: "Northern Irish",
    field: "Theoretical physics",
    affiliations: ["Atomic Energy Research Establishment, Harwell", "CERN"],
    era: "foundations",
    shortBio: "CERN physicist whose 1964 theorem turned a philosophical argument about quantum mechanics into an experimentally testable question.",
    whyTheyMatter:
      "Bell proved that no theory in which measurement results are fixed in advance by local hidden variables can reproduce all the predictions of quantum mechanics. That made entanglement an experimentally demonstrable resource, and it underlies device-independent cryptography and the way researchers think about quantum correlations.",
    life: [
      { year: "1928", event: "Born in Belfast on 28 June." },
      { year: "1948–1949", event: "Earns degrees in experimental physics and mathematical physics at Queen’s University Belfast." },
      { year: "1949–1960", event: "Works on accelerator and nuclear physics in the UK; earns a PhD from the University of Birmingham in 1956." },
      { year: "1960", event: "Joins CERN in Geneva, working on particle physics and accelerator design." },
      { year: "1964", event: "Writes “On the Einstein Podolsky Rosen paradox”, containing Bell’s theorem." },
      { year: "1966", event: "Publishes a review of the problem of hidden variables in quantum mechanics." },
      { year: "1982", event: "Alain Aspect’s experiments strongly support the quantum predictions." },
      { year: "1987", event: "Publishes the collection Speakable and Unspeakable in Quantum Mechanics." },
      { year: "1990", event: "Dies in Geneva on 1 October." },
    ],
    story: [
      {
        heading: "A particle physicist with a deep worry",
        paras: [
          "Bell made his living as a particle physicist and accelerator designer, but he spent his spare time on the foundations of quantum mechanics. He was uneasy with the idea that the theory’s predictions could be accepted while its meaning was left vague. In 1935, Einstein, Podolsky and Rosen had argued that quantum mechanics must be incomplete, because it allows correlations between distant particles that seem to require hidden information carried by each particle. Most physicists treated this as a matter of taste, since no one saw how to test it.",
        ],
      },
      {
        heading: "The theorem",
        paras: [
          "In 1964, during a year away from CERN, Bell showed that the question could be tested. He proved that any theory in which each particle carries hidden properties and no influence travels faster than light must obey a statistical limit on correlations between measurements at two locations. Quantum mechanics predicts that entangled particles can exceed that limit. In other words, local hidden variables and quantum mechanics make different predictions, and nature can decide between them.",
          "Later work by Clauser, Horne, Shimony and Holt made the inequality easier to test, and experiments by Clauser and Freedman in 1972 and by Aspect in 1982 found violations in line with quantum mechanics. Experiments since then closed more and more loopholes, and in 2015 several groups reported tests that closed the main ones at the same time. The 2022 Nobel Prize in Physics honoured Aspect, Clauser and Zeilinger for this work.",
        ],
      },
      {
        heading: "Why it matters for computing",
        paras: [
          "Bell’s theorem shows that entanglement involves correlations with no classical explanation. That is a necessary background for quantum cryptography schemes that certify security by checking Bell-type inequalities, and for the broader idea that entangled states are a computational and communication resource. Bell did not work on quantum computing himself, and he died before the field took off.",
        ],
      },
    ],
    keyContributions: [
      { title: "Bell’s theorem", year: "1964", description: "Showed that local hidden-variable theories cannot reproduce all quantum predictions for entangled particles." },
      { title: "Bell inequalities", year: "1964", description: "Statistical bounds satisfied by any local hidden-variable theory and violated by quantum mechanics, which made the question experimentally testable." },
      { title: "Anomalies in quantum field theory", year: "1969", description: "With Roman Jackiw, explained a key anomaly in particle physics, showing his range beyond foundations." },
    ],
    honors: [
      { year: "1988", name: "Dirac Medal of the Institute of Physics" },
      { year: "1989", name: "Heineman Prize for Mathematical Physics (American Physical Society)" },
    ],
    publications: [
      { title: "On the Einstein Podolsky Rosen paradox", year: "1964", venue: "Physics 1" },
      { title: "On the problem of hidden variables in quantum mechanics", year: "1966", venue: "Reviews of Modern Physics 38" },
      { title: "Speakable and Unspeakable in Quantum Mechanics", year: "1987", venue: "Cambridge University Press" },
    ],
    legacy: [
      "Bell turned a debate about interpretation into experimental physics. Today, tests of Bell inequalities are used for random number certification and for key distribution that does not depend on trusting the hardware.",
    ],
    misconceptions: [
      { myth: "Bell’s theorem proves faster-than-light communication.", fact: "Entanglement correlations cannot be used to send messages. The theorem rules out local hidden variables, not relativity." },
      { myth: "Bell proved quantum mechanics is true.", fact: "He proved that a broad class of alternative theories makes different predictions. Experiments then favoured quantum mechanics." },
    ],
    faq: [
      { q: "What is a Bell inequality?", a: "A limit on the strength of correlations that any local hidden-variable theory can produce. Quantum mechanics predicts, and experiments confirm, violations of this limit." },
      { q: "Was Bell awarded a Nobel Prize?", a: "No. He died in 1990, and the 2022 Nobel Prize recognised the experiments that tested his theorem." },
    ],
    related: [
      { label: "Entanglement", href: "/dictionary/entanglement" },
      { label: "Bell state", href: "/dictionary/bell-state" },
      { label: "E91 protocol", href: "/algorithms/e91-protocol" },
      { label: "Entanglement visualiser", href: "/entanglement-visualizer" },
    ],
    relatedPeople: ["john-clauser", "alain-aspect", "anton-zeilinger", "artur-ekert"],
    reviewed: PEOPLE_REVIEWED,
  },
  {
    slug: "charles-bennett",
    name: "Charles Bennett",
    born: "1943",
    nationality: "American",
    field: "Physics and information theory",
    affiliations: ["IBM Research"],
    era: "foundations",
    shortBio: "IBM Research physicist who helped create quantum cryptography, quantum teleportation and much of quantum information theory.",
    whyTheyMatter:
      "Bennett’s work covers more of the field than almost anyone else’s. He established that computation can in principle be done reversibly, co-invented the first quantum key distribution scheme, co-discovered quantum teleportation and superdense coding, and helped build the theory of entanglement as a resource.",
    life: [
      { year: "1943", event: "Born in the United States." },
      { year: "1970s", event: "Joins IBM Research after a PhD in physical chemistry." },
      { year: "1973", event: "Shows that universal computation can be done reversibly, building on Rolf Landauer’s work on the energy cost of erasing information." },
      { year: "1984", event: "With Gilles Brassard, proposes the BB84 quantum key distribution protocol." },
      { year: "1989", event: "Takes part in the first working demonstration of quantum key distribution over a short free-space link." },
      { year: "1992", event: "With Stephen Wiesner, introduces superdense coding." },
      { year: "1993", event: "With Brassard, Crépeau, Jozsa, Peres and Wootters, proposes quantum teleportation." },
      { year: "1996", event: "With Bernstein, Popescu, Schumacher and others, develops the theory of entanglement purification and concentration." },
      { year: "2023", event: "Receives the ACM Turing Award with Gilles Brassard, and shares the Breakthrough Prize in Fundamental Physics." },
    ],
    story: [
      {
        heading: "Information is physical",
        paras: [
          "Bennett trained as a chemist and came to computation through physics. At IBM, working with ideas from Rolf Landauer, he asked whether computation has an unavoidable energy cost. Landauer had argued that erasing a bit of information dissipates heat, but not that every logical step must be irreversible. In 1973 Bennett showed that a computer can be built from reversible steps that save a history of the computation, which cleared the way for thinking of computation as physical processes that could even obey quantum rules. Quantum gates are reversible by nature, and this early work is part of the background to that fact.",
        ],
      },
      {
        heading: "Quantum cryptography",
        paras: [
          "Stephen Wiesner had suggested in the 1970s the idea of quantum money using photons in different polarisation bases, but his paper went unpublished for years. Bennett and Brassard turned the idea into a scheme for sharing a secret key. In BB84, one party sends photons prepared in randomly chosen bases, and the other measures in randomly chosen bases. Because measuring an unknown quantum state disturbs it, an eavesdropper leaves detectable traces. The two parties compare a sample and discard disturbed runs. A working demonstration followed in 1989.",
        ],
      },
      {
        heading: "Teleportation and entanglement",
        paras: [
          "The 1993 teleportation protocol shows how an unknown quantum state can be transferred to a distant location using shared entanglement and two classical bits, without the state travelling through the space between. It does not allow faster-than-light messaging, because the classical bits are still needed. Experiments realised teleportation within a few years, and the idea is central to proposals for quantum networks and repeaters. Bennett also helped develop the theory of how to measure, concentrate and purify entanglement, treating it as a resource with its own accounting rules.",
        ],
      },
    ],
    keyContributions: [
      { title: "Reversible computation", year: "1973", description: "Showed that computation can be carried out reversibly in principle, connecting computing with thermodynamics." },
      { title: "BB84 quantum key distribution", year: "1984", description: "With Gilles Brassard, proposed the first quantum cryptography protocol." },
      { title: "Superdense coding", year: "1992", description: "With Stephen Wiesner, showed that one qubit plus shared entanglement can carry two classical bits." },
      { title: "Quantum teleportation", year: "1993", description: "Co-discovered the protocol for transferring an unknown quantum state using entanglement and classical communication." },
      { title: "Strengths and weaknesses of quantum computing", year: "1997", description: "With Bernstein, Brassard and Vazirani, showed that quantum computers are not expected to solve NP-complete problems by brute force." },
    ],
    honors: [
      { year: "2018", name: "Wolf Prize in Physics (shared with Gilles Brassard)" },
      { year: "2023", name: "ACM A. M. Turing Award (shared with Gilles Brassard)" },
      { year: "2023", name: "Breakthrough Prize in Fundamental Physics (shared)" },
    ],
    publications: [
      { title: "Quantum cryptography: public key distribution and coin tossing (with G. Brassard)", year: "1984", venue: "Proceedings of IEEE International Conference on Computers, Systems and Signal Processing" },
      { title: "Teleporting an unknown quantum state via dual classical and Einstein-Podolsky-Rosen channels", year: "1993", venue: "Physical Review Letters 70" },
      { title: "Strengths and weaknesses of quantum computing", year: "1997", venue: "SIAM Journal on Computing 26", url: "https://arxiv.org/abs/quant-ph/9701001" },
    ],
    legacy: [
      "Quantum key distribution is now sold commercially and tested over fibre and satellite links, and teleportation is a standard building block in quantum networking research. The same ideas feed into the long-term plan for a quantum internet.",
    ],
    misconceptions: [
      { myth: "Bennett co-proved the no-cloning theorem.", fact: "The no-cloning theorem was proved by Wootters and Zurek and independently by Dieks in 1982. Bennett’s work on quantum cryptography and teleportation relies on it." },
      { myth: "Teleportation moves matter instantly.", fact: "It transfers a quantum state, not matter, and it needs classical communication, so it is not faster than light." },
    ],
    faq: [
      { q: "What does BB84 stand for?", a: "The initials of Bennett and Brassard and the year 1984." },
      { q: "Is quantum key distribution unbreakable?", a: "Its security rests on physics, but real systems have imperfections that attackers can exploit. Implementation security is a major research topic." },
    ],
    related: [
      { label: "BB84 protocol", href: "/algorithms/bb84-protocol" },
      { label: "No-cloning theorem", href: "/dictionary/no-cloning-theorem" },
      { label: "Quantum teleportation lesson", href: "/learn/quantum-teleportation-lesson" },
      { label: "Quantum repeater", href: "/dictionary/quantum-repeater" },
      { label: "Quantum cryptography lesson", href: "/learn/quantum-cryptography-lesson" },
    ],
    relatedPeople: ["gilles-brassard", "william-wootters", "rolf-landauer", "artur-ekert"],
    reviewed: PEOPLE_REVIEWED,
  },
  {
    slug: "alexei-kitaev",
    name: "Alexei Kitaev",
    born: "1963",
    nationality: "Russian-American",
    field: "Theoretical physics and mathematics",
    affiliations: ["Landau Institute for Theoretical Physics", "Microsoft Research", "California Institute of Technology"],
    era: "algorithms",
    shortBio: "Caltech physicist whose ideas on phase estimation, topological quantum computation and error-correcting codes shape modern hardware roadmaps.",
    whyTheyMatter:
      "Kitaev’s work reaches into three areas that matter for building quantum computers: an algorithmic primitive (phase estimation), a way of storing information that is protected from local errors by topology, and the toric and surface codes used in today’s error-correction experiments.",
    life: [
      { year: "1963", event: "Born in the Soviet Union." },
      { year: "1989", event: "Completes a PhD at the Landau Institute for Theoretical Physics." },
      { year: "1995", event: "Introduces what became the phase estimation algorithm in a paper on the Abelian stabilizer problem." },
      { year: "1997", event: "Proposes fault-tolerant quantum computation using anyons, introducing the toric code." },
      { year: "1998", event: "With Sergey Bravyi, describes codes on a lattice with boundaries, the basis of the planar surface code." },
      { year: "1999–2001", event: "Works at Microsoft Research before moving to Caltech." },
      { year: "2001", event: "Proposes the Kitaev chain, a model with Majorana modes." },
      { year: "2006", event: "Publishes the honeycomb model, an exactly solvable model with anyons, and with John Preskill introduces topological entanglement entropy." },
      { year: "2012", event: "Receives the Breakthrough Prize in Fundamental Physics." },
    ],
    story: [
      {
        heading: "From the Landau Institute to Caltech",
        paras: [
          "Kitaev trained in the Russian tradition of theoretical physics at the Landau Institute, and he moved to the United States in the late 1990s. His early work on quantum measurement led to phase estimation, a method for reading out the eigenvalue of an operator, which is used inside Shor’s algorithm and in quantum chemistry algorithms.",
        ],
      },
      {
        heading: "Protecting information with topology",
        paras: [
          "In 1997 Kitaev proposed encoding quantum information in the collective state of a system with exotic excitations called anyons, so that no local disturbance could damage it. The toric code, a version in which qubits sit on a lattice and errors are detected by measuring local checks, is the simplest example. With Bravyi, he adapted the idea to lattices with boundaries, which led to the surface code. The surface code needs only nearest-neighbour interactions on a two-dimensional grid and tolerates comparatively high error rates, which is why Google and other groups have focused on it.",
          "Kitaev also proposed that Majorana modes, which can appear in certain superconducting wires, could serve as building blocks for topological qubits. Experimental efforts to realise them, including those at Microsoft, have been difficult and are still a subject of debate.",
        ],
      },
    ],
    keyContributions: [
      { title: "Phase estimation", year: "1995", description: "A quantum procedure for estimating the phase of an eigenvalue, used in Shor’s algorithm and in simulation." },
      { title: "Toric code and anyonic computation", year: "1997", description: "Introduced fault-tolerant quantum computation based on topological order." },
      { title: "Surface code", year: "1998", description: "With Bravyi, the planar version of the toric code, the leading architecture for error-corrected superconducting devices." },
      { title: "Kitaev chain and honeycomb model", year: "2001–2006", description: "Models that showed how Majorana modes and anyons can arise and be used." },
    ],
    honors: [
      { year: "2008", name: "MacArthur Fellowship" },
      { year: "2012", name: "Breakthrough Prize in Fundamental Physics" },
    ],
    publications: [
      { title: "Quantum measurements and the Abelian stabilizer problem", year: "1995", venue: "arXiv", url: "https://arxiv.org/abs/quant-ph/9511026" },
      { title: "Fault-tolerant quantum computation by anyons", year: "2003", venue: "Annals of Physics 303 (arXiv 1997)", url: "https://arxiv.org/abs/quant-ph/9707021" },
      { title: "Quantum codes on a lattice with boundary (with S. Bravyi)", year: "1998", venue: "arXiv", url: "https://arxiv.org/abs/quant-ph/9811052" },
    ],
    legacy: [
      "When a lab reports that increasing the size of a surface code reduces logical errors, it is demonstrating an idea whose roots are in Kitaev’s papers from the late 1990s.",
    ],
    misconceptions: [
      { myth: "Topological qubits already exist.", fact: "Proposals and partial experiments exist, but a convincing topological qubit that outperforms conventional ones has not been established." },
    ],
    faq: [
      { q: "What is the surface code?", a: "An error-correcting code in which qubits are arranged on a two-dimensional grid and checks are measured locally, derived from Kitaev’s toric code." },
      { q: "What is phase estimation?", a: "A method for reading out the phase of an eigenvalue of a unitary operator, a standard subroutine in quantum algorithms." },
    ],
    related: [
      { label: "Surface code", href: "/dictionary/surface-code" },
      { label: "Quantum error correction", href: "/learn/quantum-error-correction" },
      { label: "Path to fault tolerance", href: "/learn/path-to-fault-tolerance" },
      { label: "Logical qubit", href: "/dictionary/logical-qubit" },
    ],
    relatedPeople: ["john-preskill", "daniel-gottesman", "peter-shor", "dorit-aharonov"],
    reviewed: PEOPLE_REVIEWED,
  },
  {
    slug: "artur-ekert",
    name: "Artur Ekert",
    born: "1961",
    birthplace: "Wrocław, Poland",
    nationality: "Polish-British",
    field: "Physics",
    affiliations: ["University of Oxford", "National University of Singapore (Centre for Quantum Technologies)"],
    era: "algorithms",
    shortBio: "Physicist who invented entanglement-based quantum cryptography in 1991 and helped build Singapore’s Centre for Quantum Technologies.",
    whyTheyMatter:
      "Ekert independently proposed a different route to quantum key distribution from BB84. His E91 scheme uses entangled pairs and tests of Bell’s inequality to guarantee security, linking cryptography to the foundations of physics and inspiring device-independent schemes. He also played a leading role in building quantum research in Singapore.",
    life: [
      { year: "1961", event: "Born in Wrocław, Poland." },
      { year: "1991", event: "Publishes “Quantum cryptography based on Bell’s theorem” in Physical Review Letters while a doctoral student at Oxford." },
      { year: "1990s", event: "Works at Oxford on quantum computation, including with Richard Jozsa on Shor’s algorithm." },
      { year: "2007", event: "Becomes founding director of the Centre for Quantum Technologies at the National University of Singapore." },
    ],
    story: [
      {
        heading: "A different idea for secure keys",
        paras: [
          "Ekert was a graduate student at Oxford when he realised that the correlations of entangled particles could be used to share a key. In his scheme, a source emits entangled pairs and sends one particle to each of two parties. They measure in randomly chosen settings and later compare some of the settings. Results from certain setting combinations should violate a Bell inequality if the particles are properly entangled and no eavesdropper has interfered, and the rest of the results can be used as key.",
          "In 1992 Bennett, Brassard and Mermin pointed out that a simpler scheme without entanglement could achieve similar security, which helped clarify what makes quantum cryptography secure. Ekert’s approach remains important because it ties security to an observable test of quantum behaviour, and it anticipates device-independent key distribution, where security holds even when the devices are not fully trusted.",
        ],
      },
      {
        heading: "Quantum computing and Singapore",
        paras: [
          "Ekert also wrote with Richard Jozsa an influential 1996 review of Shor’s algorithm, and later built an Oxford group focused on quantum information. In 2007 he moved to Singapore to lead the Centre for Quantum Technologies, which became one of Asia’s main research hubs in the field. For readers in Singapore, the centre is also a route into graduate study and research jobs. Our Singapore learning track and jobs page cover study and career routes.",
        ],
      },
    ],
    keyContributions: [
      { title: "E91 protocol", year: "1991", description: "An entanglement-based key distribution scheme whose security is certified by Bell inequality tests." },
      { title: "Review of Shor’s algorithm", year: "1996", description: "With Richard Jozsa, wrote an accessible and widely read account of quantum factoring." },
      { title: "Centre for Quantum Technologies", year: "2007", description: "Founded and led a major quantum research centre in Singapore." },
    ],
    publications: [
      { title: "Quantum cryptography based on Bell’s theorem", year: "1991", venue: "Physical Review Letters 67" },
      { title: "Quantum computation and Shor’s factoring algorithm (with R. Jozsa)", year: "1996", venue: "Reviews of Modern Physics 68" },
    ],
    legacy: [
      "Device-independent protocols, which build on the E91 insight, are an active area of research because they could give security guarantees that do not rely on trusting the hardware.",
    ],
    faq: [
      { q: "What is the difference between BB84 and E91?", a: "BB84 uses single photons prepared in different bases. E91 uses entangled pairs and checks a Bell inequality to certify security." },
      { q: "Where is the Centre for Quantum Technologies?", a: "At the National University of Singapore." },
    ],
    related: [
      { label: "E91 protocol", href: "/algorithms/e91-protocol" },
      { label: "Device-independent QKD", href: "/algorithms/device-independent-qkd" },
      { label: "Singapore learning track", href: "/tracks/singapore" },
      { label: "Quantum jobs in Singapore", href: "/jobs/singapore" },
    ],
    relatedPeople: ["john-bell", "charles-bennett", "gilles-brassard", "alain-aspect"],
    reviewed: PEOPLE_REVIEWED,
  },
  {
    slug: "william-wootters",
    name: "William Wootters",
    born: "1951",
    nationality: "American",
    field: "Physics",
    affiliations: ["Williams College"],
    era: "foundations",
    shortBio: "Williams College physicist who co-proved the no-cloning theorem and co-discovered quantum teleportation.",
    whyTheyMatter:
      "The no-cloning theorem says an unknown quantum state cannot be copied perfectly. That single fact explains why quantum cryptography can detect eavesdropping and why quantum error correction needs different methods from classical redundancy. Wootters also contributed to teleportation and to the mathematics of entanglement.",
    life: [
      { year: "1951", event: "Born in the United States." },
      { year: "1980", event: "Completes a PhD at the University of Texas at Austin under John Wheeler." },
      { year: "1982", event: "With Wojciech Zurek, publishes “A single quantum cannot be cloned” in Nature." },
      { year: "1993", event: "Co-authors the quantum teleportation paper with Bennett, Brassard, Crépeau, Jozsa and Peres." },
      { year: "1998", event: "Derives a formula for the entanglement of formation of two qubits." },
    ],
    story: [
      {
        heading: "The no-cloning theorem",
        paras: [
          "In 1982, a debate arose over whether quantum mechanics could allow faster-than-light signalling by copying quantum states. Wootters and Zurek, and independently Dennis Dieks, showed that a machine that copies an arbitrary unknown quantum state cannot exist, because copying would not be compatible with the linearity of quantum mechanics. The proof is short, and its consequences are wide.",
          "In cryptography, it means an eavesdropper cannot make a perfect copy of a transmitted photon to measure later, so interception disturbs the system. In error correction, it means you cannot protect a qubit by simply making backups. Quantum codes instead spread information across entangled qubits.",
        ],
      },
      {
        heading: "Teleportation and entanglement",
        paras: [
          "Wootters is one of six authors of the 1993 teleportation paper. In 1998 he found a closed-form expression for the entanglement of formation of a pair of qubits, a measure of how much entanglement is needed to create a given state, which gave researchers a practical way to quantify entanglement in experiments. He has spent much of his career at Williams College, teaching undergraduates while doing research.",
        ],
      },
    ],
    keyContributions: [
      { title: "No-cloning theorem", year: "1982", description: "Proved with Zurek that arbitrary unknown quantum states cannot be copied." },
      { title: "Quantum teleportation", year: "1993", description: "Co-discovered the protocol for transferring a quantum state using entanglement and classical bits." },
      { title: "Entanglement of formation", year: "1998", description: "Found an explicit formula for the entanglement of two qubits." },
    ],
    publications: [
      { title: "A single quantum cannot be cloned (with W. K. Wootters and W. H. Zurek)", year: "1982", venue: "Nature 299" },
      { title: "Entanglement of formation of an arbitrary state of two qubits", year: "1998", venue: "Physical Review Letters 80" },
    ],
    legacy: [
      "No-cloning is a first lesson in quantum information courses. It also underpins proposals for quantum money and secure quantum communication.",
    ],
    misconceptions: [
      { myth: "No-cloning means quantum states can never be copied.", fact: "A known state can be prepared again and again. What is impossible is copying an unknown arbitrary state with one device." },
    ],
    faq: [
      { q: "Who proved the no-cloning theorem?", a: "William Wootters and Wojciech Zurek, and independently Dennis Dieks, in 1982." },
    ],
    related: [
      { label: "No-cloning theorem", href: "/dictionary/no-cloning-theorem" },
      { label: "Quantum teleportation lesson", href: "/learn/quantum-teleportation-lesson" },
      { label: "Entanglement", href: "/dictionary/entanglement" },
    ],
    relatedPeople: ["charles-bennett", "gilles-brassard", "artur-ekert"],
    reviewed: PEOPLE_REVIEWED,
  },
  {
    slug: "john-preskill",
    name: "John Preskill",
    born: "1953",
    nationality: "American",
    field: "Theoretical physics",
    affiliations: ["California Institute of Technology (Institute for Quantum Information and Matter)"],
    era: "modern",
    shortBio: "Caltech physicist who named quantum supremacy and the NISQ era and trained many leading researchers through his lecture notes and students.",
    whyTheyMatter:
      "Preskill is the field’s most influential commentator and teacher. His 2012 term quantum supremacy and his 2018 term NISQ gave researchers a shared vocabulary, and his freely available lecture notes taught a generation. He also contributed to error correction, topological computation and the study of black holes and information.",
    life: [
      { year: "1953", event: "Born in the United States." },
      { year: "1975", event: "Earns a bachelor’s degree at Princeton." },
      { year: "1980", event: "Completes a PhD at Harvard under Steven Weinberg." },
      { year: "1983", event: "Joins Caltech, where he later holds the Richard P. Feynman Professorship." },
      { year: "1997", event: "Writes the Caltech lecture notes on quantum computation that spread widely online." },
      { year: "2001", event: "With Daniel Gottesman and Kitaev, proposes the GKP code." },
      { year: "2006", event: "With Kitaev, introduces topological entanglement entropy." },
      { year: "2012", event: "Introduces the term quantum supremacy." },
      { year: "2018", event: "Publishes “Quantum computing in the NISQ era and beyond”." },
    ],
    story: [
      {
        heading: "A particle theorist turns to information",
        paras: [
          "Preskill began in particle physics and cosmology, and one of his well-known early results concerned magnetic monopoles in the early universe. In the 1990s he turned to quantum information after hearing about Shor’s algorithm. At Caltech he built a research group and then the Institute for Quantum Information and Matter, and he taught a course whose notes became a standard reference.",
        ],
      },
      {
        heading: "Two terms that stuck",
        paras: [
          "In a 2012 paper he used the phrase quantum supremacy for the point at which a quantum device performs a task no classical computer can. The term was later criticised and many authors now prefer quantum advantage, but it shaped discussions around Google’s 2019 experiment. In 2018 he coined NISQ, for noisy intermediate-scale quantum devices with tens to hundreds of qubits and no error correction. His message was balanced: such devices might do interesting science, but it was unclear whether they would solve useful problems before error correction arrived.",
        ],
      },
      {
        heading: "Research",
        paras: [
          "His research includes work on fault tolerance and codes, and on connections between quantum information and gravity. He and Stephen Hawking made a famous bet about whether information is lost in black holes. Hawking conceded in 2004. Later work with Patrick Hayden showed that black holes can act as very fast scramblers of information.",
        ],
      },
    ],
    keyContributions: [
      { title: "Quantum supremacy", year: "2012", description: "Coined the term for a quantum device outperforming classical computers at some task." },
      { title: "NISQ", year: "2018", description: "Defined the era of noisy intermediate-scale quantum devices and discussed its prospects." },
      { title: "Lecture notes on quantum computation", year: "1997 onward", description: "Free graduate course notes that trained many researchers." },
      { title: "GKP code", year: "2001", description: "With Gottesman and Kitaev, an encoding of a qubit in an oscillator that is now being tried in photonic and superconducting systems." },
      { title: "Topological entanglement entropy", year: "2006", description: "With Kitaev, a way to detect topological order." },
    ],
    publications: [
      { title: "Quantum computing in the NISQ era and beyond", year: "2018", venue: "Quantum 2, 79", url: "https://arxiv.org/abs/1801.00862" },
      { title: "Quantum computing and the entanglement frontier", year: "2012", venue: "arXiv", url: "https://arxiv.org/abs/1203.5813" },
      { title: "Encoding a qubit in an oscillator (with D. Gottesman and A. Kitaev)", year: "2001", venue: "Physical Review A 64", url: "https://arxiv.org/abs/quant-ph/0008040" },
    ],
    legacy: [
      "Many readers meet quantum computing through his writing. His measured tone is also a model for how to discuss claims: what has been shown, what has not, and what would count as evidence.",
    ],
    faq: [
      { q: "What does NISQ stand for?", a: "Noisy intermediate-scale quantum, describing devices with tens to a few thousand imperfect qubits and no full error correction." },
      { q: "Why do some people dislike the term quantum supremacy?", a: "Critics find the word supremacy loaded and prefer quantum advantage. The technical meaning is the same: beating classical computers at a defined task." },
    ],
    related: [
      { label: "NISQ", href: "/dictionary/nisq" },
      { label: "Quantum supremacy", href: "/dictionary/quantum-supremacy" },
      { label: "Quantum advantage", href: "/dictionary/quantum-advantage" },
      { label: "Fault tolerance", href: "/dictionary/fault-tolerance" },
    ],
    relatedPeople: ["alexei-kitaev", "daniel-gottesman", "scott-aaronson"],
    reviewed: PEOPLE_REVIEWED,
  },
];

export const people: Person[] = [...corePeople, ...morePeople, ...profilePeople];

export function getPersonBySlug(slug: string) {
  return people.find((p) => p.slug === slug);
}
