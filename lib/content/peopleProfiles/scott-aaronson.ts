import type { Person } from "../people";

export const person: Person = {
  slug: "scott-aaronson",
  name: "Scott Aaronson",
  nationality: "Not stated in the sources we checked",
  field: "Theoretical computer science: quantum computing and computational complexity theory",
  affiliations: [
    "Cornell University (BSc computer science, 1997–2000)",
    "University of California, Berkeley (PhD computer science, 2000–2004, adviser Umesh Vazirani)",
    "Institute for Advanced Study, Princeton, School of Mathematics (postdoctoral fellow, 2004–2005)",
    "University of Waterloo, Institute for Quantum Computing (postdoctoral fellow, 2005–2007)",
    "Massachusetts Institute of Technology, EECS (assistant professor from 2007, associate professor with tenure from 2013, until 2016)",
    "University of Texas at Austin, Computer Science (full professor from 2016; founding director of the Quantum Information Center)",
    "OpenAI, Alignment Team (visiting researcher, 2022–2024)",
  ],
  era: "modern",
  shortBio:
    "UT Austin complexity theorist who, with Alex Arkhipov, proposed BosonSampling and later designed a certified randomness protocol run on a 56-qubit machine.",
  whyTheyMatter:
    "Scott Aaronson works on a precise question: what can a quantum computer do efficiently, and what can it not? His answers come as theorems about complexity classes. In 2001 he gave the first non-trivial quantum lower bound for the collision problem. In 2004 he showed that quantum computing with postselection equals the classical class PP. In 2010, with Alex Arkhipov, he defined BosonSampling, a photonic task that a classical computer is unlikely to imitate efficiently under stated conjectures, and this line of work fed directly into the sampling experiments of 2019 and later. His 2023 protocol with Shih-Han Hung for certified random bits was run on a 56-qubit trapped-ion processor in 2025. He is also widely read on what such experiments do and do not show.",
  life: [
    { year: "2000", event: "Completes a BSc in computer science with honours and a minor in mathematics at Cornell University, where he studied from 1997, and starts a PhD in computer science at UC Berkeley." },
    { year: "2001", event: "On 20 November, as a Berkeley graduate student, posts “Quantum Lower Bound for the Collision Problem”, which proves that a quantum computer needs on the order of n^(1/5) queries for the problem." },
    { year: "2004", event: "Completes his Berkeley PhD, “Limits on Efficient Computation in the Physical World”, with Umesh Vazirani as adviser; wins the STOC Danny Lewin Best Student Paper Award; joins the Institute for Advanced Study as a postdoctoral fellow. On 23 December posts the paper proving that postselected quantum computing equals PP." },
    { year: "2005", event: "Moves to the Institute for Quantum Computing at the University of Waterloo as a postdoctoral fellow, a post he holds until 2007. His thesis wins Berkeley’s David J. Sakrison Memorial Prize." },
    { year: "2007", event: "Joins the MIT Department of Electrical Engineering and Computer Science as an assistant professor in the autumn." },
    { year: "2010", event: "On 14 November, with his MIT student Alex Arkhipov, posts “The Computational Complexity of Linear Optics”, the paper that defines BosonSampling. Receives a US Presidential Early Career Award for Scientists and Engineers." },
    { year: "2012", event: "Receives the National Science Foundation’s Alan T. Waterman Award." },
    { year: "2013", event: "Promoted to associate professor with tenure at MIT in the spring. Cambridge University Press publishes his book Quantum Computing Since Democritus." },
    { year: "2016", event: "Leaves MIT after nine years and joins UT Austin in the summer as David J. Bruton Jr. Centennial Professor of Computer Science and founding director of its Quantum Information Center. Named a Vannevar Bush Faculty Fellow. On 18 December, with Lijie Chen, posts “Complexity-Theoretic Foundations of Quantum Supremacy Experiments”." },
    { year: "2017", event: "On 3 November posts “Shadow Tomography of Quantum States”. Becomes a Simons Investigator." },
    { year: "2019", event: "Reviews Google’s 53-qubit quantum supremacy paper before publication and comments on it publicly, according to UT Austin news of 28 October." },
    { year: "2020", event: "Named recipient of the 2020 ACM Prize in Computing, which carries $250,000 funded by Infosys. In 2021 the BosonSampling paper receives the ACM STOC Test of Time Award." },
    { year: "2022", event: "Begins a two-year leave as a visiting researcher on the OpenAI Alignment Team in San Francisco (2022–2024). Wins a best paper award at the Computational Complexity Conference." },
    { year: "2023", event: "On 2 March, with his postdoc Shih-Han Hung, posts “Certified Randomness from Quantum Supremacy”. Elected a Fellow of the American Association for the Advancement of Science." },
    { year: "2025", event: "On 26 March a team including Aaronson and Hung posts results from a 56-qubit Quantinuum trapped-ion processor that produced 71,313 certified random bits; the work appears in Nature." },
    { year: "2026", event: "Elected a member of the US National Academy of Sciences and receives the inaugural Luca Trevisan Award for Expository Work from ACM SIGACT, according to his CV." },
  ],
  story: [
    {
      heading: "Cornell, Berkeley and a thesis about physical limits",
      paras: [
        "Aaronson’s CV gives a compact account of his training. He studied computer science at Cornell University from 1997 to 2000, graduating with honours and a minor in mathematics, then took a PhD in computer science at the University of California, Berkeley, from 2000 to 2004, supported from 2001 by an NSF Graduate Fellowship. His adviser was Umesh Vazirani. None of the pages we opened give his date or place of birth or his nationality, so this profile leaves them out.",
        "The thesis title, “Limits on Efficient Computation in the Physical World”, describes the direction of his later career. The usual question about a quantum computer is how much faster it can be. Aaronson often asked the reverse: what can it not do, and what would nature have to allow for even more powerful computers to exist? A limit is a theorem of the form “no algorithm of this kind can succeed with fewer than this many steps”, and such theorems are much harder to prove than algorithms are to find.",
        "He produced results quickly. The collision problem paper was posted in November 2001. His CV lists the C. V. Ramamoorthy Distinguished Research Award from Berkeley in 2002, the Ronald V. Book Best Student Paper Award at the Computational Complexity Conference in 2003 and 2004, and the Danny Lewin Best Student Paper Award at STOC in 2004. The thesis then won Berkeley’s David J. Sakrison Memorial Prize in 2005. Two habits from this period recur later: using quantum ideas as tools to prove facts about ordinary computers, and working in query complexity, the model where an algorithm learns about its input only by asking an oracle questions, which is where unconditional lower bounds are within reach.",
      ],
    },
    {
      heading: "Princeton, Waterloo, MIT and the move to Texas",
      paras: [
        "After the PhD he was a postdoctoral fellow in the School of Mathematics at the Institute for Advanced Study in Princeton (2004–2005) and at the Institute for Quantum Computing at the University of Waterloo (2005–2007). In autumn 2007 he joined the MIT Department of Electrical Engineering and Computer Science as an assistant professor, and his CV records promotion to associate professor with tenure in spring 2013. The MIT years produced the algebrization paper with Avi Wigderson (STOC 2008), “Quantum copy-protection and quantum money” (CCC 2009), papers on quantum advice with Greg Kuperberg and Andrew Drucker, and the BosonSampling paper with his PhD student Alex Arkhipov. In 2013 Cambridge University Press published his book Quantum Computing Since Democritus.",
        "In summer 2016 he moved to the University of Texas at Austin as David J. Bruton Jr. Centennial Professor of Computer Science and founding director of its new Quantum Information Center, according to UT Austin news. His CV now lists him as Schlumberger Chair of Computer Science and director of the centre. From 2022 to 2024 he was on leave as a visiting researcher on the OpenAI Alignment Team in San Francisco.",
        "The honours list further down this page gives the full record from his CV and UT faculty page. The ACM announcement of the 2020 ACM Prize in Computing, which carries $250,000 from an Infosys endowment, credits him with showing that simple linear-optical quantum computers are unlikely to be efficiently simulable classically, helping to lay the theoretical foundations of quantum supremacy so that evidence of a speedup could come before fault-tolerant machines, and exploring how such experiments could produce cryptographically random bits. It also cites the 2002 collision lower bound and algebrization, and notes his blog Shtetl-Optimized, his book and his TED talks. In 2018 Sapienza University of Rome gave him the Tomassoni-Chisesi Prize in Physics in its under-40 category, which stands out because both of his degrees are in computer science.",
      ],
    },
    {
      heading: "The language of complexity classes",
      paras: [
        "Almost every result below is stated in terms of complexity classes, sets of yes-or-no problems solvable within some resource limit. P contains problems an ordinary computer solves in a number of steps that grows polynomially with input size. BPP allows coin flips and a small chance of error. BQP is the quantum version: problems a quantum computer solves in polynomial time with bounded error. NP contains problems whose yes answers can be checked quickly given a certificate. The polynomial hierarchy stacks NP-style questions into levels, and experts believe it does not collapse. PP asks only for a correct answer with probability above one half, by however small a margin, which makes it very powerful.",
        "Nobody can prove that BQP is larger than BPP, since that would settle other famous open problems. So researchers prove two kinds of statement. Unconditional ones hold in restricted models, such as counting queries to an oracle. Conditional ones say that if a classical computer could efficiently do what a quantum device does, a widely held belief, such as the non-collapse of the polynomial hierarchy, would be false. The collision bound is of the first kind, the postselection theorem is an exact equality, and BosonSampling and the work with Lijie Chen are of the second kind. Keeping track of which is which is the first step in reading any claim of quantum advantage.",
      ],
    },
    {
      heading: "The collision problem: how fast can a quantum computer find a repeat?",
      paras: [
        "The collision problem, as his 2001 paper states it, is simple. A function f maps the numbers 1 to n into the same range, and you are promised that it is either one-to-one or two-to-one. Decide which, using as few evaluations of f as possible. A classical computer can use the birthday paradox: about √n random evaluations will probably reveal a repeat if one exists. A quantum algorithm needing about n^(1/3) queries was known, and the abstract of Aaronson’s paper records it as the best known. Before his paper, the only quantum lower bound was a trivial constant, unchanged since 1997.",
        "Aaronson proved that any bounded-error quantum algorithm needs on the order of n^(1/5) queries. He used the polynomial method, which turns a quantum algorithm making T queries into a polynomial of degree at most 2T, and then shows that any polynomial with the required behaviour must have high degree. The collision problem resisted the standard argument, and the abstract describes new techniques added to make it work. The same paper proved an n^(1/7) bound for deciding whether two sets are equal or differ on a constant fraction of their elements.",
        "Finding collisions is the core attack on cryptographic hash functions, and the ACM announcement presents the result as evidence that a basic cryptographic building block stays secure against quantum computers. It also shows that a quantum computer cannot exploit the two-to-one structure as dramatically as Shor’s algorithm exploits periodicity. His CV lists an extended journal version with Yaoyun Shi, “Quantum lower bounds for the collision and the element distinctness problems”, in the Journal of the ACM in 2004.",
      ],
      worked: {
        title: "Query counts for the collision problem, ignoring constant factors",
        steps: [
          "Take n = 1,000,000. Classical birthday attack: about √n = 1,000 queries.",
          "Best known quantum algorithm in 2001: about n^(1/3) = 100 queries.",
          "Aaronson’s lower bound: at least about n^(1/5) = 1,000,000^(1/5) ≈ 15.8 queries. Before 2001, nothing ruled out a constant such as 2 or 3.",
          "For a 128-bit hash, n = 2^128. Classical: 2^64. Quantum algorithm: 2^(128/3) ≈ 2^42.7. Lower bound: 2^(128/5) = 2^25.6. The bound left a gap, but it excluded any constant-query quantum attack.",
        ],
      },
      table: {
        caption: "Collision problem query counts, constants omitted (from the exponents in the 2001 abstract and the classical birthday bound)",
        head: ["Input size n", "Classical, about √n", "Quantum algorithm, about n^(1/3)", "Lower bound, about n^(1/5)"],
        rows: [
          ["10^6", "1,000", "100", "16"],
          ["10^9", "31,623", "1,000", "63"],
          ["2^64 ≈ 1.8 × 10^19", "4.3 × 10^9", "2.6 × 10^6", "7,132"],
        ],
      },
    },
    {
      heading: "Postselection: a quantum route to a classical theorem",
      paras: [
        "In December 2004 Aaronson posted a short paper with an unusual premise. Suppose a quantum computer could postselect: measure some qubit and throw away every run in which the outcome was not the one you wanted, however rare the wanted outcome is. Real devices cannot do this for free, because an outcome of probability 2^(−100) needs about 2^100 runs to appear once. Postselection pretends that cost away.",
        "He named the resulting class PostBQP and proved that it equals PP, the classical class where a correct answer only has to be more likely than not. In other words, adding free postselection to a quantum computer gives exactly the power of a classical machine that can exploit arbitrarily small biases, no more and no less.",
        "The equality has two kinds of consequence. For physics, the abstract argues that several simple-looking changes to quantum mechanics would make PP-complete problems efficiently solvable. Since PP contains NP and is believed to be vastly more powerful, he reads this as a reason to doubt such changes, a typical move in his work: using complexity theory as a constraint on physical theories. For classical computer science, the theorem gives an easy proof that PP is closed under intersection, a result of Beigel, Reingold and Spielman, and also recovers a generalisation by Fortnow and Reingold. PostBQP = PP later became a tool in the hardness arguments for BosonSampling and random circuit sampling, where the step from easy classical sampling to a collapse of the polynomial hierarchy passes through it.",
      ],
    },
    {
      heading: "Algebrization: why some proof techniques cannot settle P versus NP",
      paras: [
        "Part of complexity theory studies why its open problems are hard. Many proof techniques relativize: they work equally well if every machine has access to the same oracle. Since some oracles make P equal NP and others separate them, no relativizing proof can settle the question. A second barrier, natural proofs, rules out a broad class of circuit lower bound arguments. Yet some results got past relativization through arithmetization, turning Boolean formulas into polynomials over larger fields. Results about interactive proofs, such as IP = PSPACE and MIP = NEXP, came out this way, and the abstract notes newer circuit lower bounds, such as PP lacking linear-size circuits, that get past both barriers at once.",
        "Aaronson and Avi Wigderson, at STOC 2008 and then in the inaugural paper of ACM Transactions on Computation Theory in 2009, proposed a third barrier, algebrization. When testing a class inclusion relative to an oracle A, the simulating machine also gets a low-degree extension of A over a finite field or ring. According to their abstract, the known arithmetization results all algebrize, while settling almost all major open problems, including P versus NP, P versus RP and NEXP versus P/poly, would need non-algebrizing techniques. To prove this they introduced algebraic query complexity, and a link to communication complexity gave a by-product: an MA protocol for the Inner Product function using about √n log n bits of communication.",
      ],
    },
    {
      heading: "How BosonSampling came about",
      paras: [
        "By 2010 there was a practical puzzle. Shor’s factoring algorithm shows an exponential quantum advantage, but running it at a useful size needs a large, error-corrected universal machine. Aaronson and Arkhipov asked whether a much simpler device, not believed to be universal, could still do something no classical computer can efficiently imitate.",
        "Their answer, posted on 14 November 2010 and presented at STOC 2011, used linear optics. Identical photons enter a network of beam splitters and phase shifters, and detectors count how many photons leave in each output mode. There is no adaptive measurement and no interaction between photons beyond their quantum statistics. The abstract stresses that the model is not known to be universal, and that the paper needs no background in quantum optics.",
        "The output is a random pattern of photon counts, and the task, now called BosonSampling, is to produce samples from the same distribution. The paper proves that if a classical computer could sample exactly from it in polynomial time, the polynomial hierarchy would collapse to its third level. Real devices have loss and noise, so the main result extends hardness to approximate sampling, but this rests on two conjectures the authors could not prove: that approximating permanents of matrices with independent Gaussian entries is hard, and that such permanents are rarely tiny. The paper gives evidence for both. These conjectures are why BosonSampling is described as hard under plausible assumptions and not as proven hard. In 2021 the paper received the ACM STOC Test of Time Award.",
      ],
    },
    {
      heading: "Photons and permanents: the mathematics behind BosonSampling",
      paras: [
        "The link between photons and hard mathematics is the permanent. The determinant of a square matrix is a sum over all ways of picking one entry from each row and column, with plus and minus signs; the permanent is the same sum with every sign plus. Determinants take about n^3 steps by Gaussian elimination. The best known general method for permanents, Ryser’s formula, takes about n·2^n steps, and exact permanents are as hard as counting the solutions of NP problems.",
        "Photons are bosons, and when n photons pass through a network described by a unitary matrix U, the amplitude for a given pattern of single-photon outputs equals the permanent of an n by n submatrix of U. Fermions would give a determinant instead, which is why fermion sampling is classically easy. The smallest case, two photons on a beam splitter, already shows the effect, as the worked example computes.",
        "None of this makes BosonSampling useful for calculation. The device samples from a distribution; it does not output a permanent. Its value is as evidence that nature behaves in a way classical computers cannot efficiently match.",
      ],
      worked: {
        title: "Two photons on a beam splitter, computed as a permanent",
        steps: [
          "A balanced beam splitter has the matrix U = (1/√2) × [[1, 1], [1, −1]].",
          "Send one photon into each input. The amplitude for one photon in each output is the permanent of U.",
          "The permanent of [[a, b], [c, d]] is a·d + b·c (the determinant would be a·d − b·c).",
          "perm(U) = (1/√2)^2 × (1·(−1) + 1·1) = (1/2) × 0 = 0.",
          "So the probability of one photon in each output is 0: the photons always leave together, the Hong–Ou–Mandel effect. Two classical particles would split with probability 1/2.",
        ],
      },
      table: {
        caption: "Approximate operation counts: determinant (about n^3) versus permanent by Ryser’s formula (about n·2^n), constants omitted",
        head: ["Matrix size n (photons)", "Determinant, about n^3", "Permanent, about n·2^n"],
        rows: [
          ["10", "1,000", "10,240"],
          ["20", "8,000", "about 2.1 × 10^7"],
          ["30", "27,000", "about 3.2 × 10^10"],
          ["50", "125,000", "about 5.6 × 10^16"],
        ],
      },
    },
    {
      heading: "From photons to superconducting circuits: the foundations paper with Lijie Chen",
      paras: [
        "BosonSampling inspired a related experiment. Applying random gates to a few dozen superconducting qubits and measuring them gives a sampling task whose output distribution is easy to describe but appears hard to simulate. In December 2016 Aaronson and Lijie Chen posted “Complexity-Theoretic Foundations of Quantum Supremacy Experiments”, aimed at devices with roughly 40 to 50 high-quality qubits.",
        "Its main result changes the question. Instead of asking whether a classical algorithm can reproduce the whole output distribution, which no experiment can check, it asks whether one can pass the statistical test that an honest quantum device passes. The authors identify a hardness assumption, unrelated to sampling itself, that implies no efficient classical algorithm can. This shift from distributions to observed outputs matched the theory to what experiments report.",
        "The paper also gives a classical simulation of an n-qubit, m-gate circuit in polynomial memory and m^O(n) time, and explains why it does not refute their assumption. It shows that strong theorems of the form “easy approximate sampling implies collapse of the hierarchy” cannot be proved by relativizing techniques, resolving an open problem from the BosonSampling paper, and that Fourier Sampling gives a constant versus linear separation between quantum and randomized query complexity, refuting a conjecture of Aaronson and Andris Ambainis. Its main conclusion stays conditional on an assumption argued for but not proved.",
      ],
    },
    {
      heading: "The 2019 Google experiment and his public assessment",
      paras: [
        "In October 2019 Google reported in Nature that a 53-qubit processor had completed a random circuit sampling task in under four minutes, and estimated that a supercomputer would need over 10,000 years. UT Austin news, published on 28 October 2019, notes that Aaronson had reviewed Google’s paper before publication and that many outlets turned to him to explain it.",
        "As reported there, he told the New York Times that the result was a major breakthrough, though perhaps less of a leap than early coverage suggested, and compared it to the Wright flyer, which was not a useful airplane but was designed to prove a point and proved it. IBM argued that its Summit supercomputer could do the same calculation in 2.5 days, and the article reports that Aaronson told Quanta Magazine IBM might be right about that. A runtime of days instead of millennia narrows the gap without erasing it. He also pushed back on a public claim that quantum computing would soon make password encryption useless, writing that the technology needed to break such cryptosystems does not yet exist.",
        "These are his views as reported by his university’s news office. They follow from the technical work: sampling experiments test whether quantum devices can do something classically intractable, not useful computation, and their strength depends on how far classical simulation can be pushed, which the Aaronson and Chen paper had flagged.",
      ],
    },
    {
      heading: "Certified randomness: a use for a sampling experiment",
      paras: [
        "A user who needs random numbers usually has to trust whoever supplies them. A quantum random number generator produces bits that physics says are unpredictable, but a remote user cannot tell whether the box is honest or replaying a stored list. Certified randomness asks for bits whose randomness can be checked without trusting the hardware.",
        "Aaronson and Shih-Han Hung, then his postdoctoral fellow at UT, posted their protocol on 2 March 2023 in an 84-page paper. The user generates challenge circuits pseudorandomly from a small secret seed and sends them to a remote quantum device, which must reply quickly with samples. The user scores the samples with the linear cross-entropy benchmark. Under plausible hardness assumptions, outputs that pass must contain min-entropy proportional to the number of qubits n, and a randomness extractor turns that entropy into nearly uniform bits.",
        "A classical cheat has two bad options. Strings fixed in advance fail the benchmark, because they do not favour the likely outputs of a fresh circuit; computing likely outputs classically takes too long under the hardness assumption. The paper proves soundness under an assumption named “Long List Quantum Supremacy Verification”, justified in the random oracle model, and unconditionally in that model against an eavesdropper sharing any entanglement with the device. The main drawback is that verification costs exponential classical time, which the authors say limits practical use to about 60 qubits. They describe it as the only practical application they knew of that needs a quantum computer and can be realised today, apart from that cost.",
      ],
      worked: {
        title: "Scoring samples with the linear cross-entropy benchmark (a 3-qubit toy)",
        steps: [
          "The linear XEB score is F = 2^n × (average of p(x) over the returned samples x) − 1, where p(x) is the ideal circuit’s probability for bit string x.",
          "Take n = 3, so 8 outcomes, with ideal probabilities 0.30, 0.20, 0.15, 0.12, 0.10, 0.07, 0.04, 0.02 (sum 1.00).",
          "An honest sampler returns x with probability p(x), so the expected p(x) is the sum of p squared: 0.09 + 0.04 + 0.0225 + 0.0144 + 0.01 + 0.0049 + 0.0016 + 0.0004 = 0.1838.",
          "Honest score: F = 8 × 0.1838 − 1 = 0.4704. A cheat sending uniformly random strings has average p(x) = 1/8, so F = 8 × 0.125 − 1 = 0.",
          "The verifier sets a threshold between these values. On real random circuits of dozens of qubits, noisy hardware scores a small but statistically clear amount above zero.",
        ],
      },
    },
    {
      heading: "The 2025 trapped-ion demonstration and its limits",
      paras: [
        "On 26 March 2025 a large collaboration including Aaronson and Hung posted “Certified randomness using a trapped-ion quantum processor”, published in Nature, which ran their protocol. The arXiv abstract gives the numbers: Quantinuum’s 56-qubit H2-1 trapped-ion processor, 71,313 certified bits of entropy, and verification on several supercomputers with a measured combined sustained performance of 1.1 × 10^18 floating-point operations per second, about 1.1 exaflops.",
        "Two limits matter. The experiment claims security against what the abstract calls a restricted class of realistic near-term adversaries, weaker than the protocol’s strongest guarantee. And verification needed exascale classical computing, the exponential drawback the 2023 paper warned of: each extra qubit roughly doubles the work. Because verification relies on classical simulation, better classical algorithms affect both the security margin and the cost of checking. It is a working demonstration of a specific application, not a general-purpose advantage.",
      ],
      worked: {
        title: "Why verification gets expensive near 60 qubits (naive state-vector storage)",
        steps: [
          "A full description of an n-qubit state lists 2^n complex amplitudes.",
          "For n = 56: 2^56 ≈ 7.2 × 10^16 amplitudes. At 8 bytes each, about 5.8 × 10^17 bytes, or 576 petabytes.",
          "For n = 60: 2^60 × 8 ≈ 9.2 × 10^18 bytes, about 9.2 exabytes, 16 times more.",
          "Real verification uses cleverer methods than storing the whole state, but their cost still grows exponentially with n, which is why the 2023 paper put the practical ceiling near 60 qubits.",
        ],
      },
      table: {
        caption: "Certified randomness: the 2023 proposal and the 2025 demonstration (from the two arXiv abstracts)",
        head: ["Item", "Aaronson and Hung, March 2023", "Liu et al. (incl. Aaronson), March 2025"],
        rows: [
          ["Qubits", "General n; practical up to about 60", "56 (Quantinuum H2-1)"],
          ["Test", "Linear cross-entropy benchmark", "Linear cross-entropy benchmark"],
          ["Entropy", "Proportional to n, under hardness assumptions", "71,313 certified bits"],
          ["Adversary", "Random oracle model; entangled eavesdropper allowed", "Restricted class of realistic near-term adversaries"],
          ["Verification", "Exponential classical cost", "About 1.1 exaflops sustained"],
        ],
      },
    },
    {
      heading: "Learning quantum states with few copies: shadow tomography",
      paras: [
        "How much information does a quantum state hold? An n-qubit state has 2^n amplitudes, yet Holevo’s theorem limits measurement to n classical bits. His 2007 paper “Learnability of quantum states” began a line of work on what learning such a state requires.",
        "His 2017 paper “Shadow Tomography of Quantum States” sharpened it. You hold copies of an unknown state of dimension D and a fixed list of M two-outcome measurements, and want each acceptance probability to within error ε. Full tomography needs copies growing with D, so exponentially with qubit number. Aaronson gave a procedure using only about ε^(−4) × (log M)^4 × log D copies, up to further logarithmic factors. Since log D is just n, the behaviour of an n-qubit state on all circuits of a fixed polynomial size can be learned from polynomially many copies.",
        "The abstract notes that this resolves an open problem from his work on private-key quantum money, has consequences for copy-protected software, quantum advice and one-way communication, and that Brandão and co-authors later reduced the computation time with semidefinite programming. The bound concerns copies, not running time, and it relies on entangled measurements across many copies.",
      ],
      worked: {
        title: "Copy counts: full description versus the shadow tomography bound (orders of magnitude, constants dropped)",
        steps: [
          "Take a 50-qubit state: D = 2^50, log2 D = 50. A full density matrix has about D^2 = 4^50 ≈ 1.3 × 10^30 real parameters.",
          "Ask instead for M = 1,000,000 measurement probabilities, each to within ε = 0.1.",
          "Bound: (log2 M)^4 × log2 D / ε^4 ≈ (19.93)^4 × 50 / 0.0001 ≈ 157,800 × 50 × 10,000 ≈ 7.9 × 10^10 copies.",
          "Still large, but about 10^19 times smaller than 10^30, and doubling M or adding a qubit barely changes it. The theorem is about this scaling, not the exact count.",
        ],
      },
    },
    {
      heading: "What the work does not show",
      paras: [
        "Aaronson’s results are precise about their conditions, and a fair summary keeps them attached. Approximate BosonSampling hardness rests on two unproven conjectures about Gaussian permanents. The random circuit sampling foundations rest on a hardness assumption argued for without proof. The collision bound is unconditional but lives in the query model. Postselection is an idealisation no device offers. None of these results says a quantum computer is faster at a useful everyday task.",
        "Experiments also expose the gap between asymptotic theorems and finite devices. A theorem describes what happens as n grows; a real device has a fixed size and noise level, and classical methods can be tuned to that instance. The 2019 dispute over Google’s 10,000-year estimate is one example, and the 2025 randomness experiment, which needed exascale computing to verify its output and claimed security only against restricted adversaries, is another.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Quantum lower bound for the collision problem",
      year: "2001",
      description:
        "Proved that a quantum computer needs on the order of n^(1/5) queries to decide whether a function is one-to-one or two-to-one, the first improvement on a trivial constant bound that had stood since 1997. The best known algorithm used about n^(1/3) queries. The result, presented at STOC 2002, showed that quantum computers cannot find collisions in a constant number of steps and supported the quantum security of hash-based cryptography.",
    },
    {
      title: "PostBQP = PP",
      year: "2004",
      description:
        "Showed that quantum computers allowed to postselect on measurement outcomes solve exactly the problems in the classical class PP. The theorem gives a short proof that PP is closed under intersection, argues that simple changes to quantum mechanics would make PP-complete problems easy, and later became a key step in hardness arguments for BosonSampling and random circuit sampling.",
    },
    {
      title: "Algebrization (with Avi Wigderson)",
      year: "2008",
      description:
        "Proposed a third barrier to proofs in complexity theory, after relativization and natural proofs. In algebrization the simulating machine sees both an oracle and a low-degree extension of it. Known arithmetization results such as IP = PSPACE and MIP = NEXP algebrize, but settling P versus NP, P versus RP or NEXP versus P/poly would need non-algebrizing techniques. The paper was the inaugural article of ACM Transactions on Computation Theory.",
    },
    {
      title: "BosonSampling (with Alex Arkhipov)",
      year: "2010",
      description:
        "Defined a sampling task for identical photons in a linear-optical network and showed that exact efficient classical sampling would collapse the polynomial hierarchy to its third level. Extended the hardness to approximate sampling under two conjectures about permanents of Gaussian random matrices. The model is not known to be universal, which made it a target for near-term experiments. The paper won the STOC Test of Time Award in 2021.",
    },
    {
      title: "Foundations of quantum supremacy experiments (with Lijie Chen)",
      year: "2016",
      description:
        "Gave a hardness assumption implying that no efficient classical algorithm can pass the statistical test met by honest random circuit sampling, shifting attention from full distributions to observed outputs. Also gave a polynomial-space classical simulation algorithm, showed that strong supremacy theorems must be non-relativizing, and refuted a query complexity conjecture of Aaronson and Ambainis.",
    },
    {
      title: "Shadow tomography",
      year: "2017",
      description:
        "Showed that the acceptance probabilities of M fixed two-outcome measurements on an unknown D-dimensional state can all be estimated from a number of copies that grows only with powers of log M and log D. For n-qubit states this means polynomially many copies suffice for large families of tests. The result settled an open question from his work on private-key quantum money.",
    },
    {
      title: "Certified randomness from quantum supremacy (with Shih-Han Hung)",
      year: "2023",
      description:
        "Designed a protocol in which a remote quantum device answers pseudorandom challenge circuits, its samples are checked with the linear cross-entropy benchmark, and the verified output is turned into nearly uniform bits. Soundness holds under a stated hardness assumption or in the random oracle model. In 2025 a 56-qubit trapped-ion experiment using the protocol certified 71,313 bits.",
    },
  ],
  honors: [
    { year: "2002", name: "C. V. Ramamoorthy Distinguished Research Award, UC Berkeley" },
    { year: "2003, 2004", name: "Ronald V. Book Best Student Paper Award, IEEE Computational Complexity Conference" },
    { year: "2004", name: "Danny Lewin Best Student Paper Award, ACM STOC" },
    { year: "2005", name: "David J. Sakrison Memorial Prize for PhD thesis, UC Berkeley" },
    { year: "2009", name: "Sloan Research Fellowship; NSF CAREER Award; DARPA Young Faculty Award; TIBCO Career Development Chair, MIT" },
    { year: "2009", name: "Junior Bose Award for Excellence in Teaching, MIT" },
    { year: "2010", name: "Presidential Early Career Award for Scientists and Engineers (PECASE)" },
    { year: "2011", name: "Best Paper Award, International Computer Science Symposium in Russia" },
    { year: "2012", name: "Alan T. Waterman Award, National Science Foundation" },
    { year: "2016", name: "Vannevar Bush Faculty Fellowship" },
    { year: "2017", name: "Simons Investigator Award" },
    { year: "2018", name: "Tomassoni-Chisesi Prize in Physics (under-40 category), Sapienza University of Rome" },
    { year: "2020", name: "ACM Prize in Computing" },
    { year: "2021", name: "ACM STOC Test of Time Award (with Alex Arkhipov)" },
    { year: "2022", name: "Best Paper Award, Computational Complexity Conference" },
    { year: "2023", name: "Fellow, American Association for the Advancement of Science" },
    { year: "2026", name: "Member, US National Academy of Sciences" },
    { year: "2026", name: "Inaugural Luca Trevisan Award for Expository Work in Theoretical Computer Science, ACM SIGACT" },
  ],
  publications: [
    { title: "Quantum lower bound for the collision problem", year: "2001", venue: "arXiv quant-ph/0111102; STOC 2002", url: "https://arxiv.org/abs/quant-ph/0111102" },
    { title: "Quantum computing, postselection, and probabilistic polynomial-time", year: "2004", venue: "arXiv quant-ph/0412187; Proceedings of the Royal Society A, 2005", url: "https://arxiv.org/abs/quant-ph/0412187" },
    { title: "The computational complexity of linear optics (with A. Arkhipov)", year: "2010", venue: "arXiv 1011.3245; STOC 2011; Theory of Computing, 2013", url: "https://arxiv.org/abs/1011.3245" },
    { title: "Algebrization: a new barrier in complexity theory (with A. Wigderson)", year: "2008", venue: "STOC 2008; ACM Transactions on Computation Theory, 2009", url: "https://www.math.ias.edu/~avi/PUBLICATIONS/ABSTRACT/aw08ab.pdf" },
    { title: "Complexity-theoretic foundations of quantum supremacy experiments (with L. Chen)", year: "2016", venue: "arXiv 1612.05903; CCC 2017", url: "https://arxiv.org/abs/1612.05903" },
    { title: "Shadow tomography of quantum states", year: "2017", venue: "arXiv 1711.01053; STOC 2018", url: "https://arxiv.org/abs/1711.01053" },
    { title: "Certified randomness from quantum supremacy (with S.-H. Hung)", year: "2023", venue: "arXiv 2303.01625; STOC 2023", url: "https://www.arxiv.org/abs/2303.01625?context=cs" },
    { title: "Certified randomness using a trapped-ion quantum processor (M. Liu et al., including S. Aaronson)", year: "2025", venue: "arXiv 2503.20498; Nature, 2025", url: "https://arxiv.org/abs/2503.20498" },
  ],
  legacy: [
    "BosonSampling changed how the field argues for near-term quantum advantage. Before 2010 the main evidence that quantum computers are powerful came from algorithms such as Shor’s, which need large error-corrected machines. Aaronson and Arkhipov built a hardness argument for a restricted, non-universal device and spelled out its conditions. The ACM credits this line of work with laying theoretical foundations for quantum supremacy experiments, and the 2021 Test of Time Award reflects its influence on theory.",
    "His paper with Lijie Chen moved the theory closer to what laboratories measure, by asking whether a classical algorithm can pass a statistical test instead of reproducing a full distribution. The same paper was explicit about its limits, giving a conditional assumption and a classical simulation algorithm of its own, so it also set out what a later classical advance would need to do to undercut a supremacy claim.",
    "The certified randomness protocol with Shih-Han Hung gave sampling experiments a task with a use, and the 2025 trapped-ion experiment carried it out at 56 qubits with 71,313 certified bits. Its stated limits, exponential verification cost and a restricted adversary model in the experiment, mark the open problems that follow from it.",
    "In complexity theory proper, the collision lower bound, the PostBQP = PP theorem and algebrization are standard references; PostBQP = PP in particular became a tool that later hardness proofs reuse. His book and public writing, recognised by the 2026 Luca Trevisan Award for Expository Work, carry the same emphasis as the papers: say what a result assumes and what it does not establish.",
  ],
  misconceptions: [
    {
      myth: "A quantum computer tries every answer at once and reads off the right one.",
      fact: "Measurement returns a single outcome. A quantum algorithm must arrange interference so that wrong answers cancel and right ones reinforce. Aaronson’s lower bounds, such as the n^(1/5) bound for the collision problem, show that even with superposition some problems still need many queries.",
    },
    {
      myth: "BosonSampling proves that quantum computers are faster than classical ones.",
      fact: "The exact-sampling result is conditional on the polynomial hierarchy not collapsing, and the approximate result, which is what experiments test, also depends on two unproven conjectures about permanents of Gaussian random matrices. It is strong evidence under stated assumptions, not a proof, and the model is not known to be universal.",
    },
    {
      myth: "Certified randomness from a quantum computer is secure against any attacker.",
      fact: "The 2023 protocol is sound under a stated hardness assumption, or unconditionally in the idealised random oracle model. The 2025 experiment claimed security against a restricted class of realistic near-term adversaries, and verification needed about 1.1 exaflops of classical computing. Both papers state these limits.",
    },
    {
      myth: "Quantum supremacy experiments solve useful problems.",
      fact: "Random circuit sampling was designed to test whether a quantum device can do something classically hard, not to compute anything practical. Aaronson compared Google’s 2019 result to the Wright flyer, which proved a point without being a useful aircraft. His certified randomness protocol was an attempt to give such experiments a use.",
    },
  ],
  faq: [
    {
      q: "Where does Scott Aaronson work?",
      a: "He is a professor of computer science at the University of Texas at Austin, which he joined in summer 2016 as David J. Bruton Jr. Centennial Professor and founding director of the Quantum Information Center, according to UT Austin news. His current CV lists him as Schlumberger Chair of Computer Science and director of the centre. Before Texas he spent nine years on the MIT EECS faculty, from 2007 to 2016, and he took leave from 2022 to 2024 to work as a visiting researcher on the OpenAI Alignment Team.",
    },
    {
      q: "What is BosonSampling?",
      a: "It is a task defined by Aaronson and Alex Arkhipov in 2010. Identical photons pass through a network of beam splitters and phase shifters, and detectors count the photons in each output. The task is to produce samples from the resulting distribution of counts. Because photon amplitudes are matrix permanents, which are very hard to compute, they showed that exact efficient classical sampling would collapse the polynomial hierarchy, and that approximate sampling is hard if two conjectures about Gaussian permanents hold.",
    },
    {
      q: "What did his 2001 collision problem paper show?",
      a: "It showed that a quantum algorithm needs on the order of n^(1/5) queries to tell whether a function on n inputs is one-to-one or two-to-one. Before that, nothing excluded a constant-query quantum algorithm. The best known quantum algorithm needed about n^(1/3) queries and a classical birthday attack about n^(1/2). The ACM prize citation highlights the result as support for the security of basic cryptographic building blocks against quantum attack.",
    },
    {
      q: "What is certified randomness?",
      a: "It is a way to obtain random bits from a remote quantum device without trusting the device. In Aaronson and Shih-Han Hung’s 2023 protocol, the user sends pseudorandom challenge circuits, checks the returned samples with the linear cross-entropy benchmark, and extracts nearly uniform bits from them. Under stated hardness assumptions, passing the test forces the samples to contain entropy that grows with the number of qubits. Its main drawback is exponential classical verification cost.",
    },
    {
      q: "Has certified randomness been demonstrated?",
      a: "Yes, in a restricted form. A paper posted on 26 March 2025 and published in Nature, with Aaronson among the authors, reported running the protocol on Quantinuum’s 56-qubit H2-1 trapped-ion processor. The team certified 71,313 bits of entropy, using supercomputers with a combined sustained performance of about 1.1 exaflops for verification. Security was claimed against a restricted class of realistic near-term adversaries, which is weaker than the protocol’s strongest theoretical guarantee.",
    },
    {
      q: "What is shadow tomography?",
      a: "It is a learning task Aaronson introduced in 2017. Given copies of an unknown quantum state and a fixed list of M yes-or-no measurements, estimate each measurement’s acceptance probability to a given accuracy. He showed that the number of copies needed grows only with powers of log M and log D, where D is the dimension, instead of with D itself. The procedure needs entangled measurements across copies, and later work by others reduced its computation time.",
    },
    {
      q: "What did he say about Google’s 2019 quantum supremacy experiment?",
      a: "UT Austin news reported that he had reviewed Google’s paper before publication. He told the New York Times that it was a major breakthrough, comparing it to the Wright flyer, which was not a useful airplane but proved a point. He also said IBM might be right that its Summit supercomputer could do the task in 2.5 days, not 10,000 years, and he pushed back on claims that the result threatened current encryption. These are his views as reported.",
    },
    {
      q: "When and where was Scott Aaronson born, and what is his nationality?",
      a: "None of the pages we opened for this profile, including his CV, his UT Austin faculty page and the ACM prize announcement, give his date or place of birth or state his nationality. We have therefore left these out instead of guessing. What the sources do document is his education at Cornell and UC Berkeley and his posts at the Institute for Advanced Study, Waterloo, MIT and UT Austin.",
    },
  ],
  famousQuote: {
    text: "The original Wright flyer was not a useful airplane. […] But it was designed to prove a point. And it proved the point.",
    source: "Speaking to the New York Times about Google’s 2019 quantum supremacy experiment, as quoted by UT Austin Computer Science news, 28 October 2019",
  },
  related: [
    { label: "BosonSampling algorithm", href: "/algorithms/boson-sampling" },
    { label: "BosonSampling lab", href: "/boson-sampling-lab" },
    { label: "PostBQP", href: "/dictionary/postbqp" },
    { label: "Quantum supremacy", href: "/dictionary/quantum-supremacy" },
    { label: "Random circuit sampling", href: "/dictionary/random-circuit-sampling" },
    { label: "Cross-entropy benchmarking", href: "/dictionary/cross-entropy-benchmarking" },
    { label: "Classical shadows", href: "/dictionary/classical-shadow" },
    { label: "Quantum collision finding", href: "/algorithms/quantum-collision-finding" },
    { label: "Hong–Ou–Mandel effect", href: "/dictionary/hong-ou-mandel-effect" },
    { label: "Quantum complexity theory", href: "/learn/quantum-complexity-theory" },
  ],
  relatedPeople: ["umesh-vazirani", "andris-ambainis", "john-preskill", "peter-shor", "ashley-montanaro"],
  reviewed: "December 2026",
  sources: [
    { title: "Scott Aaronson, curriculum vitae", url: "https://www.scottaaronson.com/vita.pdf", note: "Education with dates and adviser, thesis title, every position with years (IAS, Waterloo, MIT, UT Austin, OpenAI 2022–2024), honours from 2002 to 2026, students and postdocs (Arkhipov, Hung), and selected papers with venues. Gives no birth date, birthplace or nationality." },
    { title: "ACM: ACM Prize Awarded to Pioneer in Quantum Computing (2020 ACM Prize in Computing)", url: "https://awards.acm.org/about/2020-acm-prize", note: "Prize amount and Infosys endowment, his UT Austin chair, Cornell and Berkeley degrees, and the contributions ACM credits: BosonSampling, supremacy foundations, random bits, the 2002 collision bound and algebrization." },
    { title: "UT Austin Computer Science: Scott Aaronson faculty page", url: "https://www.cs.utexas.edu/people/faculty-researchers/scott-aaronson", note: "Professorship title, research areas, nine years at MIT, and dated awards list from 2009 to 2018, including the 2015 It from Qubit collaboration and the 2016 Vannevar Bush Fellowship." },
    { title: "UT Austin Computer Science news: Computer Scientist Weighs in on Quantum Supremacy (28 October 2019)", url: "https://www.cs.utexas.edu/news/2019/computer-scientist-weighs-quantum-supremacy", note: "Joining UT in summer 2016 as founding director of the Quantum Information Center; his review of Google’s paper; the 53-qubit, under-four-minutes and 10,000-year figures; IBM’s 2.5-day estimate; the Wright flyer quote." },
    { title: "Aaronson and Wigderson, “Algebrization: A New Barrier in Complexity Theory”, abstract (Avi Wigderson’s IAS publications page)", url: "https://www.math.ias.edu/~avi/PUBLICATIONS/ABSTRACT/aw08ab.pdf", note: "Definition of algebrization via low-degree extensions, the results that algebrize (IP = PSPACE, MIP = NEXP, MAEXP ⊄ P/poly), the open problems that need non-algebrizing techniques, and the Inner Product MA protocol." },
    { title: "arXiv: Quantum Lower Bound for the Collision Problem (quant-ph/0111102)", url: "https://arxiv.org/abs/quant-ph/0111102", note: "Submission date 20 November 2001, the problem statement, the n^(1/5) lower bound, the n^(1/3) best algorithm, the 1997 trivial bound and the n^(1/7) set equality bound." },
    { title: "arXiv: Quantum Computing, Postselection, and Probabilistic Polynomial-Time (quant-ph/0412187)", url: "https://arxiv.org/abs/quant-ph/0412187", note: "Submission date 23 December 2004, PostBQP = PP, consequences for modified quantum mechanics, and the corollaries of Beigel, Reingold and Spielman and of Fortnow and Reingold." },
    { title: "arXiv: The Computational Complexity of Linear Optics (1011.3245)", url: "https://arxiv.org/abs/1011.3245", note: "Submission date 14 November 2010, the linear-optics model, collapse of the hierarchy to the third level for exact sampling, and the two permanent conjectures behind the approximate result." },
    { title: "arXiv: Complexity-Theoretic Foundations of Quantum Supremacy Experiments (1612.05903)", url: "https://arxiv.org/abs/1612.05903", note: "Submission date 18 December 2016, the 40–50 qubit target, the hardness assumption for passing the statistical test, the m^O(n) simulation algorithm, non-relativization, and the Fourier Sampling separation." },
    { title: "arXiv: Shadow Tomography of Quantum States (1711.01053)", url: "https://arxiv.org/abs/1711.01053", note: "Submission dates 3 November 2017 and 13 November 2018, the task definition, the copy-count bound, the link to private-key quantum money, and the later SDP method of Brandão and co-authors." },
    { title: "arXiv: Certified Randomness from Quantum Supremacy (2303.01625)", url: "https://www.arxiv.org/abs/2303.01625?context=cs", note: "Submission date 2 March 2023, 84 pages, the LXEB-based protocol, min-entropy linear in n, soundness assumptions, and the roughly 60-qubit practical limit from exponential verification." },
    { title: "arXiv: Certified randomness using a trapped-ion quantum processor (2503.20498)", url: "https://arxiv.org/abs/2503.20498", note: "Submission date 26 March 2025, Aaronson in the author list, the 56-qubit Quantinuum H2-1 device, 71,313 certified bits, 1.1 × 10^18 FLOPS of verification, the restricted adversary class, and the Nature DOI." },
  ],
};
