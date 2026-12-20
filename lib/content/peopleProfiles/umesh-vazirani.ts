import type { Person } from "../people";

export const person: Person = {
  slug: "umesh-vazirani",
  name: "Umesh Vazirani",
  nationality: "Not stated in the sources we checked",
  field: "Theoretical computer science: quantum complexity theory, quantum algorithms, and testing of quantum devices",
  affiliations: [
    "University of California, Berkeley, Department of Electrical Engineering and Computer Sciences (Roger A. Strauch Professor of EECS)",
    "Berkeley Quantum Computation Center (BQIC), listed as director on his homepage and the Simons Institute page, and as co-director on the EECS faculty page",
    "Simons Institute for the Theory of Computing, UC Berkeley (Research Director for Quantum Computing)",
    "NSF Quantum Leap Challenge Institute for Present and Future Quantum Computation (co-director, announced July 2020)",
  ],
  era: "algorithms",
  shortBio:
    "Berkeley theorist who co-founded quantum complexity theory, proved the square-root limit on quantum search, and built tests that certify untrusted quantum devices.",
  whyTheyMatter:
    "Umesh Vazirani helped turn quantum computing from a physics idea into a branch of computer science with exact rules. With his student Ethan Bernstein he defined an efficient universal quantum Turing machine, showed how little precision it needs, placed quantum polynomial time between BPP and P^#P, and gave the first formal oracle evidence against the complexity-theoretic Church–Turing thesis. With Bennett, Bernstein and Brassard he proved that brute-force quantum search cannot beat about the square root of the search space. Later, with Vidick, Reichardt, Unger, Mahadev and others, he asked how a classical user can check that a quantum device is honest, which led to certified randomness and device-independent key distribution.",
  life: [
    { year: "1981", event: "Graduates from MIT; the Berkeley EECS page lists a B.S., the Simons Institute page a BTech in computer science." },
    { year: "1986", event: "Receives a PhD in computer science from UC Berkeley, according to the EECS faculty page; the Simons Institute page gives 1985." },
    { year: "1987", event: "Named an NSF Presidential Young Investigator, the earliest honour on his EECS faculty page." },
    { year: "1989", event: "His first listed doctoral student, Milena Mihail, completes a PhD at Berkeley, according to his homepage." },
    { year: "1993", event: "Presents “Quantum complexity theory”, written with Ethan Bernstein, at the ACM Symposium on Theory of Computing (STOC)." },
    { year: "1994", event: "Publishes a book on computational learning theory with Michael Kearns through MIT Press." },
    { year: "1997", event: "On 1 January “Strengths and weaknesses of quantum computing”, with Bennett, Bernstein and Brassard, is posted to arXiv as quant-ph/9701001." },
    { year: "1997", event: "The full version of “Quantum complexity theory” (author copy dated 8 September 1997) appears in SIAM Journal on Computing; Bernstein completes his PhD the same year." },
    { year: "2005", event: "Elected a Fellow of the Association for Computing Machinery (ACM)." },
    { year: "2011", event: "On 25 November posts “Certifiable quantum dice” with Thomas Vidick, whose Berkeley PhD he supervised that year." },
    { year: "2012", event: "Shares the Fulkerson Prize with Sanjeev Arora and Satish Rao for sparsest cut algorithms; posts papers on CHSH rigidity (3 September) and device-independent key distribution (5 October)." },
    { year: "2014", event: "Organises the Simons Institute programme on Quantum Hamiltonian Complexity in the spring semester." },
    { year: "2018", event: "Elected to the US National Academy of Sciences; on 2 April posts the cryptographic test of quantumness with Brakerski, Christiano, Mahadev and Vidick." },
    { year: "2020", event: "Named co-director of the NSF Institute for Present and Future Quantum Computation, a five-year, $25 million institute led by Berkeley (announced 24 July)." },
    { year: "2023", event: "Receives the 30-year STOC Test of Time Award from ACM SIGACT for the 1993 paper with Bernstein." },
    { year: "2025", event: "Receives the FOCS Test of Time Award, the latest honour on his EECS page, and co-organises the Simons Institute Summer Cluster on Quantum Computing." },
  ],
  story: [
    {
      heading: "What the public record says",
      paras: [
        "The official pages about Umesh Vazirani are short and factual, and this profile keeps to them. The Berkeley EECS faculty page gives his title as Professor and Roger A. Strauch Chair in Electrical Engineering and Computer Sciences, and its biography calls him the Roger A. Strauch Professor of EECS. It lists a B.S. from MIT in 1981 and a PhD in computer science from Berkeley in 1986, and says his research interests lie primarily in quantum computing.",
        "Some sources disagree on small points, and we report both versions. The Simons Institute page calls the MIT degree a BTech in computer science and gives the PhD year as 1985. The EECS page calls him co-director of the Berkeley Quantum Computation Center (BQIC), while his homepage and the Simons page call him its director.",
        "None of the pages we opened gives his date or place of birth, and none states his nationality. We have left those fields out rather than guess from his name, education or employer. An earlier version of this page called him American; no source we opened says so, and the claim has been removed.",
        "What the sources document well is the work. His homepage lists 56 selected publications, from pseudo-random generation and learning theory in the 1980s, through quantum complexity and quantum algorithms from 1993 to 2003, to quantum Hamiltonian complexity, device testing and certified randomness after 2009. Most of this profile explains what the quantum results say and why they matter.",
      ],
    },
    {
      heading: "Berkeley, students and the classical work",
      paras: [
        "Vazirani’s academic home is Berkeley, where he also earned his doctorate. His homepage lists the courses he has taught, including quantum computing in 2004, 2007, 2009, 2016 and 2019, a course called Qubits, Quantum Mechanics and Computers in 2005 and 2012, and discrete mathematics, algorithms and graduate algorithms. The EECS page lists his current teaching as EECS C191A, Introduction to Quantum Computing I, and CS 294-66 on quantum computing.",
        "He did not start in quantum computing. The earliest papers on his homepage, from 1983 to 1996, deal with pseudo-random generation, semi-random sources, leader election, approximability, the permanent, learning theory and online bipartite matching. The EECS page lists a 1994 MIT Press book with Michael Kearns on computational learning theory. Graph algorithms brought the 2012 Fulkerson Prize, shared with Sanjeev Arora and Satish Rao; the Simons Institute page says it was for approximation algorithms for the sparsest cut problem, which asks how to split a network while cutting as few links as possible relative to the sizes of the parts. The EECS page also lists ACM SIGECOM (2024) and FOCS (2025) Test of Time awards. A thread runs through the early work: what can be done with imperfect randomness, and how to prove that a procedure works against the worst input. Both questions returned decades later in his work on certifying quantum randomness.",
        "His homepage also lists sixteen former PhD students with years, starting with Milena Mihail (1989), David Zuckerman (1991), Madhu Sudan (1992), Sridhar Rajagopalan (1994) and Sanjeev Arora (1994). The table reproduces the quantum-era part with the affiliations the page gives, which may be out of date. Later students named there include Urmila Mahadev, a co-author with Vidick on the 2018 paper discussed below.",
      ],
      table: {
        caption: "Vazirani’s former PhD students from 1997 to 2011, as listed on his Berkeley homepage (affiliations as the page gives them)",
        head: ["Year", "Student", "Affiliation listed"],
        rows: [
          ["1997", "Ethan Bernstein", "Research scientist, Microsoft Corporation"],
          ["1999", "Ashwin Nayak", "Waterloo and Perimeter Institute"],
          ["2001", "Andris Ambainis", "University of Latvia"],
          ["2004", "Scott Aaronson", "MIT"],
          ["2004", "Jordan Kerenidis", "University of Paris"],
          ["2006", "Ben Reichardt", "University of Southern California"],
          ["2009", "Alexandra Kolla", "University of Illinois, Urbana-Champaign"],
          ["2011", "Thomas Vidick", "Caltech"],
        ],
      },
    },
    {
      heading: "The question of 1993: does physics change what is efficient?",
      paras: [
        "Complexity theory sorts problems by how quickly the work needed to solve them grows with input size. Problems solvable in a number of steps bounded by a polynomial, such as n² or n³ for n input bits, count as efficient. The class BPP collects problems a randomised classical computer solves in polynomial time while being wrong with probability at most one third; repeating and taking a majority vote drives the error as low as one likes.",
        "Behind this sits a belief the Bernstein–Vazirani paper calls the complexity-theoretic Church–Turing thesis: any reasonable model of computation can be simulated by a probabilistic Turing machine with at most polynomial slowdown. If it holds, BPP is a law of nature. Quantum mechanics was the obvious challenger, because describing many interacting quantum particles on a classical computer seems to need exponentially many numbers.",
        "David Deutsch had already defined a model of a quantum Turing machine, and the paper’s introduction credits Deutsch and Jozsa with early work that exploited quantum features to solve oracle problems exactly, where classical probabilistic machines need exponential time on some inputs. But exact solution is a demanding standard. The fair comparison is with a classical machine allowed a small chance of error, and against that the early examples gave no separation.",
        "Bernstein and Vazirani built a complexity theory for Deutsch’s model and tested the thesis against it. Their abstract lists the results: an efficient universal quantum Turing machine; constructions for looping, branching and composition, which are far from trivial for quantum machines; quantum operations such as changing the computational basis and carrying out any unitary transformation of polynomial dimension; a bound of O(log T) bits of precision for a T-step computation; an oracle separation from bounded-error classical computation; and BPP ⊆ BQP ⊆ P^#P. The work appeared at STOC 1993 and in full in SIAM Journal on Computing in 1997, supported by NSF grant CCR-9310214.",
      ],
    },
    {
      heading: "Making a quantum Turing machine a workable model",
      paras: [
        "A classical Turing machine follows a finite table: in a given state, reading a given symbol, it writes a symbol, moves its head, and enters a new state. A quantum Turing machine replaces each entry with complex amplitudes over all possible outcomes. Its whole configuration is then a superposition, and each step must keep the total probability equal to one; physicists call such a step unitary.",
        "Programming is harder than it sounds. Quantum evolution is reversible, so a program cannot simply erase a variable, and the paper builds on reversible classical machines. Timing is a second problem: branches of a superposition that finish at different times cannot interfere cleanly, so every branch must take the same number of steps.",
        "The universal machine is the central result. Given the description of another quantum machine, an input, a step count T and an accuracy ε, it produces a state close to what that machine would produce. The paper describes it as a deterministic Turing machine with a single quantum operation, a quantum coin flip on one bit, with slowdown polynomial in T, the input length and 1/ε. So efficient quantum computation does not depend on which quantum machine is chosen.",
        "A worry about any analogue model is that it might hide unlimited power in infinitely precise constants. The paper shows that O(log T) bits of precision in the amplitudes suffice for T steps, because errors in unitary steps add up at most linearly. The worked example puts numbers on this, ignoring machine-dependent constants.",
      ],
      worked: {
        title: "How much precision does a billion-step quantum computation need?",
        steps: [
          "Take T = 10⁹ steps and a target total error ε = 0.01.",
          "Errors add at most linearly, so with error δ per step the total is at most T × δ. We need δ ≤ 0.01 / 10⁹ = 10⁻¹¹.",
          "Writing a number to within 10⁻¹¹ needs about log₂(10¹¹) = 11 × 3.32 ≈ 36.5, so about 37 bits.",
          "Compare log₂(T) = log₂(10⁹) ≈ 29.9: the requirement is log₂(T) plus a few bits for the accuracy target.",
          "If T grows a thousandfold to 10¹², the requirement rises by only log₂(1000) ≈ 10 bits, to about 47. Longer computations do not need ever more digits, which is why the paper treats quantum Turing machines as discrete devices.",
        ],
      },
    },
    {
      heading: "Where BQP sits: between BPP and P^#P",
      paras: [
        "BQP, bounded-error quantum polynomial time, is the class of problems a quantum computer solves in polynomial time with error probability at most one third. The paper proves BPP ⊆ BQP ⊆ P^#P. The first containment says a quantum computer can do anything an efficient randomised classical computer can. The second puts a ceiling on quantum power.",
        "P^#P is the class of problems a classical machine solves in polynomial time with help from an oracle that counts, exactly, the solutions to a problem. It contains NP and the whole polynomial hierarchy. Why does BQP fit inside? The probability of a quantum outcome is a sum over exponentially many computational paths, each with a positive or negative amplitude. A counting oracle can add up those contributions, so a classical machine with that help can compute the acceptance probability of any quantum computation.",
        "The paper draws a sharp conclusion: proving unconditionally that quantum machines beat probabilistic ones would need a major breakthrough in complexity theory, because a proof that BQP is larger than BPP would also prove that P^#P is larger than BPP, a famous open problem. So evidence for quantum advantage had to come in a weaker form.",
        "That form is an oracle separation. An oracle is a black box answering queries about a hidden function, and an oracle result compares quantum and classical machines given the same box. The paper exhibits an oracle relative to which a quantum Turing machine solves a problem in polynomial time while any bounded-error probabilistic machine needs n^ω(log n) time, more than any polynomial. Its abstract calls this the first formal evidence that quantum Turing machines violate the complexity-theoretic Church–Turing thesis. The journal version notes that Daniel Simon soon strengthened the gap to roughly 2^(n/2), and that Peter Shor then gave polynomial-time quantum algorithms for factoring and discrete logarithms.",
      ],
    },
    {
      heading: "The Bernstein–Vazirani algorithm, step by step",
      paras: [
        "The problem now taught under both their names is the building block of the oracle separation. A hidden string s of n bits defines a function: for each n-bit input x, the oracle returns the parity of the bits that x and s share, written s·x mod 2. The task is to find s. Each classical query yields one bit of information and s has n bits, so n queries are needed; the natural strategy queries x = 100…0, then 010…0, and so on.",
        "A quantum computer needs one query. Put n qubits in |0…0⟩ and apply a Hadamard gate to each, giving an equal superposition of all 2^n inputs. Query the oracle in phase form, so each input x picks up a sign (−1)^(s·x). Apply Hadamards again and measure: the result is s, with certainty.",
        "The final amplitude of an outcome y is the average over all x of (−1)^((s⊕y)·x), where ⊕ is bitwise addition without carry. If y = s every term is +1 and the average is 1. If y differs from s anywhere, exactly half the terms are +1 and half −1, and they cancel. This is the interference the paper identifies as the heart of the quantum advantage on the Fourier sampling problem.",
        "One query against n is a linear gap. The superpolynomial separation uses a recursive version, now called recursive Fourier sampling, where answering a top-level question requires solving many lower-level instances; interference handles each level while classical costs compound. In a paper first posted on 9 September 2002, Scott Aaronson, one of Vazirani’s students, proved a quantum lower bound for recursive Fourier sampling showing the Bernstein–Vazirani algorithm for it is close to optimal, and argued that the need to uncompute intermediate garbage may limit efficient quantum computation.",
      ],
      worked: {
        title: "Recovering the secret s = 1011 with one query",
        steps: [
          "Take n = 4 and s = 1011. Classically, queries x = 1000, 0100, 0010 and 0001 return parities 1, 0, 1, 1, revealing s one bit at a time: 4 queries.",
          "Quantum: after the first Hadamards each of the 16 inputs has amplitude 1/√16 = 1/4. The oracle multiplies each by (−1)^(s·x). For x = 1010, s·x = 1 + 0 + 1 + 0 = 2, even, so the sign is +; for x = 1000, s·x = 1, so the sign is −.",
          "After the second Hadamards, the amplitude of outcome y is (1/16) × Σₓ (−1)^((s⊕y)·x).",
          "For y = 1011 = s, s⊕y = 0000, all 16 terms are +1, and the amplitude is 16/16 = 1: probability 1.",
          "For y = 0011, s⊕y = 1000, so the sign depends only on the first bit of x. Eight inputs give + and eight give −, so the sum is 0 and this outcome never appears.",
          "The same cancellation removes all 15 wrong answers. For n = 1,000 bits the classical method needs 1,000 queries and the quantum one still needs one.",
        ],
      },
    },
    {
      heading: "Strengths and weaknesses: the square-root speed limit",
      paras: [
        "After Shor’s factoring algorithm an obvious question followed: could quantum computers solve all of NP, including the NP-complete problems behind scheduling, routing and logic puzzles? The paper by Bennett, Bernstein, Brassard and Vazirani, posted on 1 January 1997, gave strong evidence that the answer is no for methods that treat the problem as a black box.",
        "Its abstract states that relative to a uniformly random oracle, with probability 1, NP cannot be solved on a quantum Turing machine in time o(2^(n/2)). In search terms: if one of N = 2^n items is marked and the only access is by queries, no quantum algorithm finds it with fewer than order √N queries. The abstract notes that Grover’s algorithm makes the bound tight, so generic quantum search cannot be improved beyond a constant factor. A second bound says that relative to a random permutation oracle, NP ∩ coNP cannot be solved in time o(2^(n/3)).",
        "The idea of the proof is simple to state. Run an algorithm with no item marked and track how much of its state, at each query, rests on each position. On average each position gets only about 1/N of the weight. Marking one position can change the final state only in proportion to the weight placed there over all queries, which with T queries adds up to about T/√N. Telling the cases apart needs a constant difference, so T must be of order √N.",
      ],
      worked: {
        title: "Searching a list of 2⁴⁰ items",
        steps: [
          "Let N = 2⁴⁰ = 1,099,511,627,776 items with one marked.",
          "A classical search in random order needs on average N/2 = 549,755,813,888 queries.",
          "Grover’s algorithm uses about (π/4) × √N. √N = 2²⁰ = 1,048,576 and π/4 ≈ 0.7854, so about 823,550 queries.",
          "The lower bound says every quantum algorithm needs at least a constant times √N, of order one million here, so none can do much better than Grover.",
          "The ratio is about 549,755,813,888 / 823,550 ≈ 667,000: a large gain, but polynomial. Doubling n from 40 to 80 squares the quantum cost.",
        ],
      },
      table: {
        caption: "Queries for unstructured search of N = 2ⁿ items: classical average versus Grover’s algorithm, which meets the square-root lower bound",
        head: ["n", "N = 2ⁿ", "Classical average (N/2)", "Grover ≈ (π/4)√N"],
        rows: [
          ["20", "1,048,576", "524,288", "804"],
          ["30", "1,073,741,824", "536,870,912", "25,736"],
          ["40", "1,099,511,627,776", "549,755,813,888", "823,550"],
          ["50", "1,125,899,906,842,624", "562,949,953,421,312", "26,353,589"],
        ],
      },
    },
    {
      heading: "What the 1990s results did not show",
      paras: [
        "Both landmark papers are statements relative to oracles. The Bernstein–Vazirani separation shows a black box for which quantum machines beat classical ones; it does not prove BQP larger than BPP without the box, and the paper itself explains why such a proof is out of reach.",
        "The four-author lower bound rules out fast quantum search for algorithms that use the problem only through queries. It does not prove that NP-complete problems lack efficient quantum algorithms. An algorithm that looks at the internal structure of a formula or graph is not covered. What the result shows is that such an algorithm would have to exploit structure, as a fast classical algorithm would; quantum parallelism alone will not do it.",
        "This is why the result is often cited against exaggerated claims. A common picture of a quantum computer is a machine that tries all answers at once and picks the right one. Taken literally, that picture gives only a square-root saving. Shor’s algorithm works because factoring has hidden periodic structure that interference can expose, not because the computer checks all factors in parallel.",
        "The 1993 model also left physical questions open. A quantum Turing machine is abstract; the paper says nothing about noise or how to build one. The precision result concerns how exactly a program’s amplitudes must be written down, not how well a physical gate performs.",
        "Within these limits the framework has lasted. In 2023 ACM SIGACT gave “Quantum complexity theory” its 30-year STOC Test of Time Award, with a citation saying that the paper joined computation to quantum mechanics and launched research in theoretical computer science and theoretical physics that continues, and that it shaped experimental work too.",
      ],
    },
    {
      heading: "How a classical referee can command a quantum device",
      paras: [
        "From around 2009 Vazirani turned to a question early quantum complexity theory had not needed: if someone hands you a box claiming to be a quantum computer, how can you check, by classical means, what it does? Quantum states cannot be inspected directly without disturbing them, so the answer has to come from the box’s outputs.",
        "The tool is a Bell test recast as a game. In the CHSH game, named after Clauser, Horne, Shimony and Holt, a referee sends random bits a and b to two players who cannot communicate. Each replies with one bit, x and y, and they win if x ⊕ y equals a AND b. Classical strategies win at most 75 per cent of rounds. Players sharing an entangled pair of qubits can win cos²(π/8) ≈ 85.4 per cent, and Tsirelson’s optimality result says no quantum strategy does better.",
        "The paper by Ben Reichardt, Falk Unger and Vazirani, posted on 3 September 2012, proves a strong converse of Tsirelson’s result, now called rigidity. Its abstract says the only way to win many games is for the players to share a state close to a product of EPR pairs and to use measurements close to the optimal ones. A high score does not just show that the devices are quantum; it pins down what they are doing. From this the authors let a classical referee certify an entangled state in two untrusted devices and command them to perform chosen operations, with applications to shared secret keys.",
      ],
      worked: {
        title: "How 1,000 rounds of the CHSH game expose classical devices",
        steps: [
          "A classical strategy wins at most 0.75 of rounds: at most 750 expected wins in 1,000.",
          "The optimal quantum strategy wins cos²(π/8). Since cos(π/8) ≈ 0.9239, this is ≈ 0.8536, about 854 expected wins.",
          "The spread of a classical score is √(1,000 × 0.75 × 0.25) = √187.5 ≈ 13.7 wins.",
          "A score of 854 is (854 − 750) / 13.7 ≈ 7.6 standard deviations above the classical maximum.",
          "In the usual notation S = 8p − 4: p = 0.75 gives S = 2, the classical limit, and p = 0.8536 gives S ≈ 2.83 = 2√2, Tsirelson’s limit. Rigidity says a score near 2√2 forces the devices close to EPR pairs and the textbook measurements.",
        ],
      },
    },
    {
      heading: "Certifiable quantum dice and keys from untrusted devices",
      paras: [
        "Quantum measurement is a natural source of random numbers, but a device that claims to output quantum randomness could be replaying a stored list. Vazirani and his student Thomas Vidick attacked this in a paper posted on 25 November 2011, “Certifiable quantum dice, or, testable exponential randomness expansion”.",
        "Its abstract describes a protocol in which a pair of quantum devices turns a seed of O(log n) uniform bits into n bits of true randomness, certified by a simple statistical test on the outputs, assuming only that the devices cannot signal to each other. A modified version uses O(log³ n) seed bits and remains secure against a quantum adversary who may have had earlier access to the devices and be entangled with them. The logic links back to CHSH: devices that win more often than any classical strategy allows cannot have fixed their answers in advance.",
        "The same ideas settled a problem in quantum key distribution. In a paper posted on 5 October 2012, Vazirani and Vidick gave what the abstract calls the first device-independent proof of security for a key distribution protocol that extracts a linear amount of key under a constant rate of noise. It assumes only that the two laboratories are spatially isolated and that the devices and the eavesdropper obey quantum mechanics; earlier proofs needed many independent device pairs or no noise. The work was later published in Physical Review Letters. Device independence matters because real systems have been attacked through flaws in hardware rather than mathematics.",
      ],
      worked: {
        title: "How short is the seed for a million certified random bits?",
        steps: [
          "Target output: n = 1,000,000 bits. log₂(1,000,000) ≈ 19.9, so ignoring constants the O(log n) seed is about 20 bits.",
          "That is about 1,000,000 / 19.9 ≈ 50,000 output bits per seed bit.",
          "The version secure against a quantum adversary uses O(log³ n) bits: 19.9³ ≈ 7,900, still about 126 times shorter than the output.",
          "Doubling the output to 2,000,000 bits raises log₂ n by only 1, so the first seed grows by about one bit. The paper’s real constants are larger than 1, but the growth rate is as shown.",
        ],
      },
    },
    {
      heading: "One device, one classical verifier: the 2018 test of quantumness",
      paras: [
        "Two-device protocols need two separated devices that provably cannot communicate, which is hard to guarantee. The paper by Zvika Brakerski, Paul Christiano, Urmila Mahadev, Umesh Vazirani and Thomas Vidick, posted on 2 April 2018 and revised to a fourth version in May 2021, replaces that physical assumption with cryptography.",
        "Its abstract describes a model with a single polynomial-time quantum device talking to a polynomial-time classical verifier, and gives two protocols: one lets the verifier check efficiently that the device is truly quantum, the other extracts certifiable randomness from a single untrusted device.",
        "The key ingredient is what the authors call post-quantum secure trapdoor claw-free functions with an adaptive hardcore bit, built from the hardness of the learning with errors (LWE) problem. In outline, a claw-free function maps pairs of inputs to the same output, and finding such a pair, a claw, is believed hard even for a quantum computer. The verifier holds a secret trapdoor that makes claws easy for it. An honest quantum device can prepare a superposition over both members of a claw and measure it in a way that yields answers a classical device could not produce without finding the claw. The adaptive hardcore bit property stops a cheating device from obtaining both kinds of information at once.",
        "The trade-off is that security now rests on a computational assumption rather than the laws of physics alone. The table compares the approaches in this profile.",
      ],
      table: {
        caption: "Approaches to certifying an untrusted quantum device in Vazirani’s papers (arXiv submission dates)",
        head: ["Paper (arXiv date)", "Devices", "Rests on", "Main output"],
        rows: [
          ["Vazirani and Vidick, 25 Nov 2011", "Two, unable to signal", "No-signalling", "n random bits from O(log n) seed bits"],
          ["Reichardt, Unger and Vazirani, 3 Sep 2012", "Two, unable to communicate", "CHSH rigidity", "Certified EPR pairs and commanded operations"],
          ["Vazirani and Vidick, 5 Oct 2012", "Two, in isolated labs", "Quantum mechanics and isolation", "Secret key under constant noise"],
          ["Brakerski, Christiano, Mahadev, Vazirani and Vidick, 2 Apr 2018", "One", "Hardness of LWE", "Test of quantumness and certified randomness"],
        ],
      },
    },
    {
      heading: "Ground states, supremacy and where the work stands now",
      paras: [
        "Alongside device testing, his homepage lists work in quantum Hamiltonian complexity from about 2009: the detectability lemma, area laws for one-dimensional systems, the complexity of one-dimensional quantum states, a polynomial-time algorithm for ground states of one-dimensional gapped Hamiltonians, and noisy ground states. The common question is when the lowest-energy state of a chain of interacting quantum particles has a compact classical description that an algorithm can find. An area law, which says entanglement across a cut stays bounded instead of growing with system size, is the structural fact that makes such descriptions possible.",
        "The homepage also lists papers on local tests of global entanglement, on the D-Wave machine, and on quantum supremacy and random circuit sampling, the task in which a processor samples outputs of a random circuit chosen to be hard for classical computers. Earlier entries from 1998 to 2003 cover quantum algorithms for the non-Abelian hidden subgroup problem, adiabatic optimisation, quantum walks and quantum finite automata.",
        "His institutional roles have grown with the field. On 24 July 2020 Berkeley EECS announced that he would co-direct the Institute for Present and Future Quantum Computation, one of three NSF Quantum Leap Challenge Institutes, with $25 million over five years. Berkeley leads it, with partners at UCLA, UCSB, USC, Caltech, UT Austin, MIT and the University of Washington. Its stated goals include error-correction and benchmarking methods, understanding what quantum computers can compute, algorithms for today’s rudimentary hardware, and training a quantum workforce.",
        "At the Simons Institute he is Research Director for Quantum Computing, and its page lists him as an organiser of programmes from Quantum Hamiltonian Complexity in 2014 to Quantum Algorithms, Complexity, and Fault Tolerance in 2024, summer clusters on quantum computing in 2025 and 2026, and a programme called A Quantum Sprint scheduled for spring 2027. The direction since 1993 is consistent: the first papers asked what an ideal quantum computer could do in principle; the later ones ask what a real, noisy, possibly untrustworthy device is doing, and how a classical user can know.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Complexity theory for quantum Turing machines",
      year: "1993",
      description:
        "With Ethan Bernstein, presented at STOC 1993 and published in full in SIAM Journal on Computing in 1997. The paper built an efficient universal quantum Turing machine in Deutsch’s model, showed that O(log T) bits of precision suffice for T steps, gave programming primitives for reversible quantum machines, and proved BPP ⊆ BQP ⊆ P^#P. It won the 30-year STOC Test of Time Award in 2023.",
    },
    {
      title: "First formal oracle evidence against the complexity-theoretic Church–Turing thesis",
      year: "1993",
      description:
        "The same paper gave an oracle problem, recursive Fourier sampling, that a quantum Turing machine solves in polynomial time while any bounded-error probabilistic machine needs n^ω(log n) time. Its one-level building block is the Bernstein–Vazirani algorithm, which recovers an n-bit hidden string from parity queries with a single quantum query instead of n classical ones.",
    },
    {
      title: "Square-root lower bound for quantum search",
      year: "1997",
      description:
        "With Bennett, Bernstein and Brassard, proved that relative to a random oracle NP cannot be solved by a quantum Turing machine in time o(2^(n/2)), and that NP ∩ coNP needs time beyond o(2^(n/3)) relative to a random permutation oracle. Since Grover’s algorithm meets the first bound, generic quantum search cannot be improved beyond a constant factor.",
    },
    {
      title: "Rigidity of the CHSH game and classical command of quantum systems",
      year: "2012",
      description:
        "With Ben Reichardt and Falk Unger, proved a strong converse of Tsirelson’s bound: devices that win many CHSH games must share a state close to EPR pairs and use near-optimal measurements. This lets a purely classical referee certify entanglement in untrusted devices and direct them to perform chosen operations, with applications to key distribution.",
    },
    {
      title: "Certified randomness expansion and device-independent key distribution",
      year: "2011–2012",
      description:
        "With Thomas Vidick, gave a protocol in which two non-signalling devices expand O(log n) seed bits into n certified random bits, and the first device-independent security proof for quantum key distribution that tolerates a constant noise rate while producing a linear amount of key, assuming only isolated laboratories and quantum mechanics.",
    },
    {
      title: "Cryptographic test of quantumness from a single device",
      year: "2018",
      description:
        "With Brakerski, Christiano, Mahadev and Vidick, introduced a model in which one untrusted polynomial-time quantum device talks to a classical verifier, and gave protocols to verify that the device is quantum and to extract certified randomness from it. Security rests on trapdoor claw-free functions with an adaptive hardcore bit, built from learning with errors.",
    },
  ],
  honors: [
    { year: "1987", name: "NSF Presidential Young Investigator" },
    { year: "2005", name: "ACM Fellow" },
    { year: "2012", name: "Delbert Ray Fulkerson Prize (shared with Sanjeev Arora and Satish Rao)" },
    { year: "2018", name: "Member, US National Academy of Sciences" },
    { year: "2023", name: "STOC 30-year Test of Time Award, for “Quantum complexity theory” with Ethan Bernstein" },
    { year: "2024", name: "ACM SIGECOM Test of Time Award" },
    { year: "2025", name: "FOCS Test of Time Award" },
  ],
  publications: [
    { title: "Quantum complexity theory (with Ethan Bernstein)", year: "1997", venue: "SIAM Journal on Computing (preliminary version at STOC 1993)", url: "https://people.eecs.berkeley.edu/~vazirani/pubs/bv.pdf" },
    { title: "Strengths and weaknesses of quantum computing (with C. H. Bennett, E. Bernstein and G. Brassard)", year: "1997", venue: "arXiv:quant-ph/9701001 (journal DOI 10.1137/S0097539796300933)", url: "https://arxiv.org/abs/quant-ph/9701001" },
    { title: "Certifiable quantum dice, or, testable exponential randomness expansion (with Thomas Vidick)", year: "2011", venue: "arXiv:1111.6054", url: "https://arxiv.org/abs/1111.6054" },
    { title: "Classical command of quantum systems via rigidity of CHSH games (with B. W. Reichardt and F. Unger)", year: "2012", venue: "arXiv:1209.0449", url: "https://arxiv.org/abs/1209.0449" },
    { title: "Fully device independent quantum key distribution (with Thomas Vidick)", year: "2012", venue: "arXiv:1210.1810; Physical Review Letters", url: "https://arxiv.org/abs/1210.1810" },
    { title: "A cryptographic test of quantumness and certifiable randomness from a single quantum device (with Z. Brakerski, P. Christiano, U. Mahadev and T. Vidick)", year: "2018", venue: "arXiv:1804.00640", url: "https://arxiv.org/abs/1804.00640" },
  ],
  legacy: [
    "The vocabulary most researchers use to compare quantum and classical computers comes from the 1993 paper with Bernstein: an efficient universal quantum machine, the class BQP with BPP below it and P^#P above it, and oracle separations as the accepted form of evidence for quantum advantage. The 2023 STOC Test of Time Award recognised that the paper started lasting research in both theoretical computer science and theoretical physics.",
    "The four-author lower bound with Bennett, Bernstein and Brassard set the realistic expectation for quantum speedups on unstructured problems: a square root, not an exponential. It is the standard reply to the claim that quantum computers try every answer at once, and it showed that Grover’s algorithm is optimal for generic search.",
    "His later work moved the field from asking what an ideal quantum computer could do to asking how anyone can check what a real one does. CHSH rigidity, certified randomness expansion, device-independent key distribution and the 2018 single-device test of quantumness form a line of results on verification that continues in work on testing near-term quantum processors.",
    "His homepage lists sixteen former PhD students, from Milena Mihail in 1989 to Thomas Vidick in 2011, including Ethan Bernstein, Ashwin Nayak, Andris Ambainis, Scott Aaronson, Jordan Kerenidis, Ben Reichardt and Alexandra Kolla, and later students such as Urmila Mahadev. Through the Simons Institute programmes he has organised since 2014 and the NSF institute he co-directs, the same training role now reaches a much wider group of researchers.",
  ],
  misconceptions: [
    {
      myth: "The Bernstein–Vazirani algorithm on its own proves that quantum computers are exponentially faster than classical ones.",
      fact: "The basic algorithm needs one query where a classical method needs n, a linear gap. The superpolynomial oracle separation in the 1993 paper comes from a recursive version of the problem, and even that is a result relative to an oracle, not an unconditional proof that BQP is larger than BPP.",
    },
    {
      myth: "The 1997 lower bound proves that quantum computers can never solve NP-complete problems efficiently.",
      fact: "It proves that algorithms treating the problem as a black box cannot beat about √N queries. An algorithm that exploits the internal structure of a specific problem is not covered. The result shows that quantum parallelism alone is not enough, which is a weaker but still important statement.",
    },
    {
      myth: "A quantum Turing machine needs infinitely precise amplitudes, so it is an unrealistic analogue device.",
      fact: "Bernstein and Vazirani showed that O(log T) bits of precision in the transition amplitudes suffice for a T-step computation, so the required precision grows only slowly with running time. This is a statement about specifying the machine, separate from the problem of physical noise.",
    },
    {
      myth: "To trust a quantum random number generator you must trust whoever built it.",
      fact: "Vazirani and Vidick’s 2011 protocol certifies randomness from two devices using only a statistical test and the assumption that the devices cannot signal to each other, and the 2018 protocol with Brakerski, Christiano and Mahadev does it with one device under a cryptographic assumption.",
    },
  ],
  faq: [
    {
      q: "What is Umesh Vazirani best known for in quantum computing?",
      a: "Three things. First, the 1993 paper with Ethan Bernstein that founded quantum complexity theory, with an efficient universal quantum Turing machine, the containments BPP ⊆ BQP ⊆ P^#P, and the first oracle evidence that quantum machines beat bounded-error classical ones. Second, the 1997 paper with Bennett, Bernstein and Brassard proving that quantum search cannot beat about the square root of the search space. Third, work since 2011 on certifying untrusted quantum devices, including certified randomness and device-independent key distribution.",
    },
    {
      q: "Where does he work and what positions does he hold?",
      a: "He is the Roger A. Strauch Professor of Electrical Engineering and Computer Sciences at the University of California, Berkeley. His homepage and the Simons Institute page list him as director of the Berkeley Quantum Computation Center, while the EECS faculty page says co-director. He is Research Director for Quantum Computing at the Simons Institute for the Theory of Computing, and since 2020 co-director of the NSF Institute for Present and Future Quantum Computation, a Quantum Leap Challenge Institute led by Berkeley.",
    },
    {
      q: "Where was he educated?",
      a: "Both his EECS faculty page and the Simons Institute page say he graduated from MIT in 1981; the EECS page calls the degree a B.S. and the Simons page a BTech in computer science. He earned his PhD in computer science at UC Berkeley. The EECS page gives the year as 1986 and the Simons page as 1985. We report both because the official sources differ, and we have not found a page that settles it.",
    },
    {
      q: "What nationality is he, and when and where was he born?",
      a: "None of the official pages we opened, including his Berkeley faculty page, his homepage and the Simons Institute page, states his nationality, date of birth or place of birth. We have therefore left those details out rather than infer them from his name, education or employer. If you need them for a citation, check a primary biographical source such as an official biography published by an academy or an employer.",
    },
    {
      q: "What does the Bernstein–Vazirani algorithm do?",
      a: "It finds a hidden n-bit string s when the only access is an oracle that returns the parity s·x mod 2 for any input x. Classically each query reveals one bit, so n queries are needed. The quantum algorithm applies Hadamard gates, queries the oracle once in superposition, applies Hadamards again and measures s with certainty, because every wrong answer’s amplitude cancels to zero. It is a standard teaching example and a common hardware benchmark.",
    },
    {
      q: "What is BQP and how did Bernstein and Vazirani bound it?",
      a: "BQP is the class of problems a quantum computer solves in polynomial time with error probability at most one third. Bernstein and Vazirani proved BPP ⊆ BQP ⊆ P^#P: a quantum computer can do anything an efficient randomised classical computer can, and a classical computer with an exact counting oracle can simulate any efficient quantum computation. They noted that proving BQP larger than BPP without oracles would require a major breakthrough in complexity theory.",
    },
    {
      q: "Does the BBBV lower bound mean Grover’s algorithm is the best possible?",
      a: "For unstructured search, yes, up to a constant factor. The paper by Bennett, Bernstein, Brassard and Vazirani shows that any quantum algorithm needs order √N queries to find a marked item among N, relative to a random oracle, and Grover’s algorithm uses about (π/4)√N. For a list of 2⁴⁰ items that is roughly 820,000 quantum queries against an average of about 550 billion classical ones. Problems with exploitable structure can admit larger speedups.",
    },
    {
      q: "What is certified randomness and how did his work contribute?",
      a: "Certified randomness is random output whose unpredictability can be proven by a test, without trusting the device that made it. In 2011 Vazirani and Vidick showed that two quantum devices which cannot signal each other can expand a seed of O(log n) bits into n certified random bits. In 2018, with Brakerski, Christiano and Mahadev, he gave a protocol that works with a single device by relying on the hardness of the learning with errors problem.",
    },
  ],
  related: [
    { label: "Bernstein–Vazirani algorithm", href: "/algorithms/bernstein-vazirani" },
    { label: "Quantum complexity theory", href: "/learn/quantum-complexity-theory" },
    { label: "BQP", href: "/dictionary/bqp" },
    { label: "Oracle separation", href: "/dictionary/oracle-separation" },
    { label: "Query complexity", href: "/dictionary/query-complexity" },
    { label: "Grover’s algorithm", href: "/algorithms/grovers-algorithm" },
    { label: "Bell states and the CHSH test", href: "/learn/bell-states-and-the-chsh-test" },
    { label: "Device-independent QKD", href: "/algorithms/device-independent-qkd" },
    { label: "Quantum random number generator", href: "/dictionary/quantum-random-number-generator" },
    { label: "Random circuit sampling", href: "/dictionary/random-circuit-sampling" },
  ],
  relatedPeople: ["ethan-bernstein", "charles-bennett", "gilles-brassard", "thomas-vidick", "urmila-mahadev", "scott-aaronson"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Umesh Vazirani: Berkeley EECS faculty profile",
      url: "https://www2.eecs.berkeley.edu/Faculty/Homepages/vazirani.html",
      note: "Official faculty page: title and chair, B.S. MIT 1981 and PhD Berkeley 1986, co-director of BQIC, research areas, current courses, the full honours list from 1987 to 2025, and the 1994 MIT Press book with Kearns. No birth details or nationality.",
    },
    {
      title: "Umesh V. Vazirani: personal homepage, UC Berkeley",
      url: "https://people.eecs.berkeley.edu/~vazirani",
      note: "His homepage: Roger A. Strauch Professor title, director of BQIC, courses taught 1999–2019, current and former PhD students with years and listed affiliations, and 56 selected publications grouped by topic and period.",
    },
    {
      title: "Umesh Vazirani: Simons Institute for the Theory of Computing",
      url: "https://simons.berkeley.edu/people/umesh-vazirani",
      note: "Simons Institute profile: Research Director for Quantum Computing, BTech MIT 1981 and PhD Berkeley 1985 (differs from the EECS page), research interests, 2012 Fulkerson Prize for sparsest cut with Arora and Rao, and programmes organised from 2014 to 2027.",
    },
    {
      title: "Umesh Vazirani to help lead $25 million quantum computing center (Berkeley EECS news, 24 July 2020)",
      url: "https://eecs.berkeley.edu/news/umesh-vazirani-help-lead-25-million-quantum-computing-center/",
      note: "Department news: co-director of the NSF Institute for Present and Future Quantum Computation, $25 million over five years, partner universities, research and training goals, and his BQIC and Simons Institute roles.",
    },
    {
      title: "Scott Aaronson, “Quantum Lower Bound for Recursive Fourier Sampling”, arXiv:quant-ph/0209060",
      url: "https://arxiv.org/abs/quant-ph/0209060",
      note: "arXiv abstract page: submission 9 September 2002 (v2 December 2004), credits Bernstein and Vazirani with one of the earliest quantum algorithms, for recursive Fourier sampling, and argues that their algorithm is close to optimal.",
    },
    {
      title: "Bernstein and Vazirani, “Quantum Complexity Theory” (author copy, dated 8 September 1997)",
      url: "https://people.eecs.berkeley.edu/~vazirani/pubs/bv.pdf",
      note: "Full paper: affiliations, NSF grant, abstract and main results (universal QTM with a quantum coin flip, O(log T) precision, n^ω(log n) oracle separation, BPP ⊆ BQP ⊆ P^#P), section headings, and the introduction’s remarks on Deutsch–Jozsa, Simon, Shor and Grover.",
    },
    {
      title: "Bennett, Bernstein, Brassard and Vazirani, “Strengths and Weaknesses of Quantum Computing”, arXiv:quant-ph/9701001",
      url: "https://arxiv.org/abs/quant-ph/9701001",
      note: "arXiv abstract page: authors, submission date 1 January 1997, the o(2^(n/2)) random-oracle bound for NP, the o(2^(n/3)) permutation-oracle bound for NP ∩ coNP, and the note that Grover’s algorithm makes the first bound tight.",
    },
    {
      title: "ACM SIGACT: STOC Test of Time Award 2023 citations",
      url: "https://sigact.org/prizes/stoc_tot/citation2023.html",
      note: "Award page: “Quantum complexity theory” by Bernstein and Vazirani (1993) in the 30-year category, the citation on its impact across computer science, physics and experiment, and the other 2023 winners.",
    },
    {
      title: "Vazirani and Vidick, “Certifiable Quantum Dice”, arXiv:1111.6054",
      url: "https://arxiv.org/abs/1111.6054",
      note: "arXiv abstract page: submission date 25 November 2011, O(log n) seed expanded to n random bits under no-signalling, and the O(log³ n) seed version secure against a quantum adversary.",
    },
    {
      title: "Reichardt, Unger and Vazirani, “Classical command of quantum systems via rigidity of CHSH games”, arXiv:1209.0449",
      url: "https://arxiv.org/abs/1209.0449",
      note: "arXiv abstract page: submission date 3 September 2012, the strong converse to Tsirelson’s CHSH bound, certification of EPR pairs and commanded operators by a classical referee, and the key distribution application.",
    },
    {
      title: "Vazirani and Vidick, “Fully device independent quantum key distribution”, arXiv:1210.1810",
      url: "https://arxiv.org/abs/1210.1810",
      note: "arXiv abstract page: submission 5 October 2012, revision 25 November 2012, first device-independent security proof with linear key under constant noise, its assumptions, and the Physical Review Letters DOI.",
    },
    {
      title: "Brakerski, Christiano, Mahadev, Vazirani and Vidick, “A Cryptographic Test of Quantumness and Certifiable Randomness from a Single Quantum Device”, arXiv:1804.00640",
      url: "https://arxiv.org/abs/1804.00640",
      note: "arXiv abstract page: submission 2 April 2018 and v4 of 4 May 2021, the single-device model with a classical verifier, the two protocols, and trapdoor claw-free functions with an adaptive hardcore bit built from LWE.",
    },
  ],
};
