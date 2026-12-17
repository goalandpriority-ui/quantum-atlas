import type { Person } from "../people";

export const person: Person = {
  slug: "ronald-de-wolf",
  name: "Ronald de Wolf",
  born: "1973",
  birthplace: "Zaandam, Netherlands",
  nationality: "Dutch",
  field: "Theoretical computer science: quantum computing, query and communication complexity",
  affiliations: [
    "CWI (Centrum Wiskunde & Informatica), Amsterdam: Algorithms & Complexity group (PhD student 1997–2001, postdoc 2002–2006, tenured senior researcher from January 2007, group leader from November 2023)",
    "University of Amsterdam, Institute for Logic, Language and Computation (part-time full professor from 1 March 2011)",
    "QuSoft (member)",
    "Quantum Software Consortium (one of six main PIs from 2017; coordinator since late 2023)",
    "University of California, Berkeley (postdoc, September 2001 to August 2002)",
    "Google Research (part-time position, listed on his homepage)",
  ],
  era: "algorithms",
  shortBio:
    "Dutch computer scientist at CWI and the University of Amsterdam, co-author of the polynomial method for quantum lower bounds and a 2023 Gödel Prize winner.",
  whyTheyMatter:
    "Ronald de Wolf works on the question that sits under every claim of quantum speed-up: how much can a quantum computer save, and how do you prove that it cannot save more? As a PhD student he co-wrote “Quantum Lower Bounds by Polynomials” (1998), which turned query algorithms into polynomials and used their degree to bound what any quantum algorithm can do. He then helped build quantum communication complexity, including quantum fingerprinting, and showed that quantum arguments can prove purely classical theorems, about error-correcting codes and about the size of linear programs for the travelling salesman problem. The second line of work earned a shared Gödel Prize in 2023. His free lecture notes are used to teach quantum computing in many courses.",
  life: [
    { year: "1973", event: "Born on 28 January in Zaandam, the Netherlands, according to his CV, which also gives his nationality as Dutch." },
    { year: "1995", event: "Shares the Best Paper award at the Dutch AI conference NAIC'95 with Shan-Hwei Nienhuys-Cheng, for a paper on the subsumption theorem in inductive logic programming." },
    { year: "1996", event: "Completes a master's degree in computer science, cum laude, at Erasmus University Rotterdam in June, with a thesis on inductive logic programming supervised by Nienhuys-Cheng." },
    { year: "1997", event: "Completes a master's degree in philosophy, cum laude, at Erasmus University Rotterdam in July. Springer publishes “Foundations of Inductive Logic Programming” (LNAI 1228), written with Nienhuys-Cheng. In August he starts a PhD at CWI and the University of Amsterdam." },
    { year: "1998", event: "“Quantum Lower Bounds by Polynomials”, by Beals, Buhrman, Cleve, Mosca and de Wolf, is posted on arXiv on 18 February." },
    { year: "2001", event: "“Quantum fingerprinting”, with Buhrman, Cleve and Watrous, is posted on 1 February. On 6 September he defends his thesis “Quantum Computing and Communication Complexity” cum laude at the University of Amsterdam, supervised by Harry Buhrman and Paul Vitányi." },
    { year: "2001–2002", event: "Postdoc at UC Berkeley with Umesh Vazirani, funded by an NWO Talent grant." },
    { year: "2002", event: "Returns to CWI as a postdoc in September. With Iordanis Kerenidis he posts, on 9 August, an exponential lower bound for 2-query locally decodable codes proved by a quantum argument." },
    { year: "2003", event: "Receives the ERCIM Cor Baayen Award, given to a promising young researcher in computer science and applied mathematics, for his PhD work." },
    { year: "2007", event: "Becomes a tenured senior researcher at CWI in January, after four years as a postdoc there." },
    { year: "2008", event: "Receives an NWO Vidi grant worth 600,000 euros for quantum computing research (running 2008–2013)." },
    { year: "2009", event: "Posts “Non-locality and Communication Complexity”, a review written with Buhrman, Cleve and Massar, on 21 July." },
    { year: "2011", event: "Appointed part-time professor of theoretical computer science, in particular algorithms and complexity, at the University of Amsterdam from 1 March." },
    { year: "2012", event: "Shares the STOC 2012 Best Paper award for “Linear vs. semidefinite extended formulations” with Fiorini, Massar, Pokutta and Tiwary. Gives his inaugural lecture, “What quantum computing can do for you”, on 20 September." },
    { year: "2017", event: "Becomes one of six main PIs of the Quantum Software Consortium, an NWO Gravitation project with roughly 20 million euros over ten years." },
    { year: "2023", event: "Shares the Gödel Prize for the extended formulations paper (journal version, J. ACM 2015), presented at STOC 2023 in Orlando. Becomes leader of CWI's Algorithms & Complexity group in November and coordinator of the Quantum Software Consortium in late 2023." },
  ],
  story: [
    {
      heading: "Two degrees in Rotterdam, and a book on logic programming",
      paras: [
        "De Wolf did not arrive in quantum computing through physics. His CV records that he studied computer science at Erasmus University Rotterdam from 1991 to 1996 and, overlapping with it, philosophy from 1993 to 1997. He finished both with master's degrees cum laude: computer science in June 1996, with a thesis titled “Contributions to Inductive Logic Programming” supervised by Shan-Hwei Nienhuys-Cheng, and philosophy in July 1997, with a thesis on “Philosophical Applications of Computational Learning Theory” supervised by Gert-Jan Lokhorst.",
        "Inductive logic programming is a branch of machine learning in which the learned hypotheses are written as logic programs, sets of if-then rules that a computer can reason with. A central notion is subsumption, a way of saying that one rule is more general than another. De Wolf and Nienhuys-Cheng won the best paper award at the Dutch AI conference NAIC'95 for a paper whose title promised to tidy up “the mess around the subsumption theorem”. In 1997 Springer published their monograph “Foundations of Inductive Logic Programming” as volume 1228 of Lecture Notes in Artificial Intelligence.",
        "The philosophy thesis points at an interest that runs through his later work: what can be learned, or computed, from limited access to information. Computational learning theory asks how many examples a learner needs before it can be confident about a hidden rule. Query complexity, the area where de Wolf made his first quantum contribution, asks how many questions an algorithm must put to a hidden input before it can be confident about a property of that input. The two questions have the same shape, and his homepage still lists theoretical machine learning among his interests, next to error-correcting codes, data structures and operations research.",
        "This background matters for reading his quantum work. Much of it is not about building quantum algorithms but about proving limits, and about using quantum reasoning as a tool to settle questions in classical computer science. Both habits fit someone trained first in logic and the theory of learning, where the main results are often statements of what cannot be done.",
      ],
    },
    {
      heading: "A PhD at CWI during quantum computing's first years",
      paras: [
        "In August 1997 de Wolf began a PhD at CWI, the Dutch national research institute for mathematics and computer science in Amsterdam, jointly with the University of Amsterdam. His supervisors were Harry Buhrman, named in CWI's 2011 announcement as the leader of its Algorithms and Complexity group, and Paul Vitányi, according to both his CV and the University of Amsterdam's Album Academicum. Shor's factoring algorithm was three years old and Grover's search algorithm two. The field was small enough that a PhD student could work on its central open questions.",
        "His CV lists research visits during the PhD to Oxford, Calgary, LRI in Paris and Waterloo. Calgary was where Richard Cleve and John Watrous worked in 2001, and the arXiv record of “Quantum fingerprinting” lists both with a University of Calgary affiliation. Within six months of starting, de Wolf was a co-author of “Quantum Lower Bounds by Polynomials”, posted on 18 February 1998 with Robert Beals, Buhrman, Cleve and Michele Mosca. The journal version appeared in the Journal of the ACM in 2001, as his CV lists.",
        "His thesis, “Quantum Computing and Communication Complexity”, was defended on 6 September 2001 and awarded cum laude. The Album Academicum lists its keywords as theoretical computer science, quantum computers, algorithms, complexity, communication theory and cryptography. The thesis title names the two models that organise most of his work: the query model, in which an algorithm learns about an input by asking about its bits, and the communication model, in which two parties with separate inputs exchange messages.",
        "In 2003 the European Research Consortium for Informatics and Mathematics gave him its Cor Baayen Award. CWI's 2011 announcement describes the award as recognising the most promising young researcher in computer science and applied mathematics from an ERCIM country that year, and his homepage says it was given for the PhD thesis. In 2001 he also co-organised the QIP 2001 workshop in Amsterdam, an early edition of what is now the main annual conference of the field.",
      ],
    },
    {
      heading: "Berkeley, a permanent post at CWI, and the Amsterdam quantum community",
      paras: [
        "After the PhD, an NWO Talent grant paid for a year as a postdoc at the University of California, Berkeley, from September 2001 to August 2002, hosted by Umesh Vazirani. His survey “Quantum Communication and Complexity”, a preprint dated 3 August 2002, carries a Berkeley affiliation. He then returned to CWI as a postdoc from September 2002 to December 2006, held an NWO Veni grant from 2005 to 2008, and became a tenured senior researcher in January 2007.",
        "From that base the career grew in steps that his CV dates precisely. An NWO Vidi grant ran from 2008 to 2013; CWI's 2011 news item gives its value as 600,000 euros. On 1 March 2011 he became a part-time full professor, one day a week, at the University of Amsterdam's Institute for Logic, Language and Computation, in a chair of theoretical computer science with a focus on algorithms and complexity. His inaugural lecture, on 20 September 2012, was titled “What quantum computing can do for you”. An ERC Consolidator Grant, QPROGRESS, followed for 2014 to 2019; CWI's 2023 news item dates the award to 2013.",
        "He is a member of QuSoft, the Amsterdam research centre for quantum software, and since 2017 one of six main PIs of the Quantum Software Consortium, an NWO Gravitation project that his CV describes as having roughly 20 million euros over ten years, split between Amsterdam, Delft and Leiden. Since late 2023 he has coordinated the consortium, and his homepage lists him as chair of its executive board. Also since November 2023 he has led CWI's Algorithms & Complexity group. His homepage adds a 20 per cent position at Google Research.",
        "Service is a large part of the record. He was programme committee chair of QIP 2015 and co-chair of QIP 2018, served on the QIP steering committee from 2007 to 2011, was an editor of SIAM Journal on Computing from 2016 to 2023 and of Quantum Information & Computation from 2011 to 2018, a managing editor of Theory of Computing until 2020, and is now a coordinating editor of the journal Quantum. His CV lists nine completed PhD students between 2006 and 2024, among them Srinivasan Arunachalam and András Gilyén, who won the same Cor Baayen Award in 2019.",
      ],
    },
    {
      heading: "The query model: counting questions, not steps",
      paras: [
        "To see why the polynomial method mattered, start with the model it lives in. In query complexity an algorithm must compute a function f of an N-bit input x = x1 x2 … xN, but it cannot read the input directly. It has a black box, often called an oracle, and each call to the box reveals one bit. The cost of an algorithm is the number of calls it makes in the worst case. All other work, however long, is free.",
        "That sounds artificial, but almost every famous quantum algorithm is a query algorithm at heart. Deutsch–Jozsa decides whether a function is constant or balanced. Simon's algorithm finds a hidden XOR pattern. Grover's algorithm searches N unsorted items for a marked one. Shor's algorithm finds the period of a function. In each case the speed-up is a saving in the number of times the function has to be evaluated, and the rest of the circuit is cheap by comparison.",
        "A quantum query is more powerful than a classical one because it can be made on a superposition of positions. The oracle maps a basis state |i, b⟩ to |i, b ⊕ xi⟩, so a register holding a superposition over many values of i gets every corresponding bit written into its phases or amplitudes at once. The algorithm cannot simply read all those bits out, because measurement collapses the state. What it can do is arrange interference so that the right answer becomes likely.",
        "Three standards of correctness are compared. An exact algorithm must always be right; its query count is written QE(f), and the classical deterministic count is D(f). A zero-error algorithm may sometimes say “don't know” but is never wrong. A bounded-error algorithm must be right with probability at least 2/3 on every input; its count is Q2(f). Upper bounds come from designing algorithms. Lower bounds, showing that no algorithm at all can do better, are much harder, because they must rule out every possible quantum circuit, including ones nobody has thought of.",
        "Before 1998 the best known quantum lower bound tool was a hybrid argument by Bennett, Bernstein, Brassard and Vazirani, which showed that searching needs on the order of √N queries and so Grover's algorithm is optimal. The 1998 paper gave a second, more algebraic tool that could be applied to every function in a systematic way.",
      ],
    },
    {
      heading: "The polynomial method: why T queries mean degree 2T",
      paras: [
        "The key observation of “Quantum Lower Bounds by Polynomials” is simple to state. Treat the input bits x1, …, xN as variables. Before any query, the amplitudes of the algorithm's state do not depend on x at all, so they are polynomials of degree 0. A query multiplies or swaps amplitudes using the value of one bit, which can raise the degree by at most 1. The unitary operations between queries are fixed linear maps, which mix amplitudes but cannot raise the degree. So after T queries every amplitude is a polynomial in x of degree at most T. This is Lemma 4.1 of the paper.",
        "The probability of an outcome is a sum of squared magnitudes of amplitudes, so it is a polynomial of degree at most 2T. Because each xi is 0 or 1, xi² = xi, and any polynomial can be reduced to a multilinear one, with no variable raised to a power above 1. The paper's Lemma 4.2 states that the acceptance probability is a real multilinear polynomial of degree at most 2T.",
        "That turns a question about algorithms into a question about polynomials. If an algorithm computes f exactly, its acceptance probability equals f(x) on every input, so f itself must have degree at most 2T. Every Boolean function has a unique multilinear polynomial representation, so its degree deg(f) is a fixed number, and the exact quantum query count satisfies QE(f) ≥ deg(f)/2. If the algorithm only needs to be right with probability 2/3, the acceptance probability approximates f to within 1/3 everywhere, so Q2(f) is at least half the approximate degree of f, the smallest degree of any polynomial that stays within 1/3 of f on all inputs.",
        "Polynomial degree had been studied by classical complexity theorists for years, including Nisan and Szegedy, and by approximation theorists for much longer. The paper's contribution was to connect that large body of mathematics to quantum algorithms, so that known theorems about degree became quantum lower bounds almost immediately. The worked example shows the lemma in action on the smallest interesting case.",
      ],
      worked: {
        title: "Deutsch's algorithm as a polynomial: one query, degree 2, and parity of two bits",
        steps: [
          "Input: two bits x1 and x2. Goal: compute their parity x1 XOR x2 with one quantum query. Use a phase oracle that multiplies the amplitude of position i by (−1)^xi, and write (−1)^xi = 1 − 2xi, which is a polynomial of degree 1 in xi.",
          "Start with the index qubit in (|0⟩ + |1⟩)/√2, positions 0 and 1 standing for x1 and x2. After one query the amplitudes are (1 − 2x1)/√2 and (1 − 2x2)/√2. Each is a polynomial of degree 1, matching Lemma 4.1 with T = 1.",
          "Apply a Hadamard gate. The amplitude of |1⟩ becomes [(1 − 2x1) − (1 − 2x2)]/2 = x2 − x1. Still degree 1.",
          "Probability of measuring 1: (x2 − x1)² = x1² − 2x1x2 + x2². On bits, x1² = x1 and x2² = x2, so this is x1 + x2 − 2x1x2, a multilinear polynomial of degree 2 = 2T.",
          "Check all four inputs: (0,0) gives 0; (0,1) gives 1; (1,0) gives 1; (1,1) gives 1 + 1 − 2 = 0. That is exactly parity, so one quantum query computes it with certainty, where a classical algorithm must read both bits.",
          "Now go the other way. Parity of N bits has the multilinear form [1 − (1 − 2x1)(1 − 2x2)…(1 − 2xN)]/2, whose degree is N. Any exact quantum algorithm therefore needs at least N/2 queries. Running the two-bit trick on N/2 pairs achieves N/2, so the bound is tight; the paper's Table 1 lists N/2 for parity in the exact, zero-error and bounded-error settings.",
        ],
      },
    },
    {
      heading: "What the polynomials proved: OR, AND, parity and symmetric functions",
      paras: [
        "The paper applied the method to the functions that every algorithm designer meets first. For OR, which asks whether at least one input bit is 1, and AND, which asks whether all are, the exact and zero-error quantum query complexities are both N: a quantum computer that must never err gains nothing at all over reading every bit. With bounded error, both need Θ(√N) queries, which matches Grover's algorithm and confirms that it cannot be beaten. For parity, quantum algorithms need N/2 queries in all three settings, so the saving is exactly a factor of 2 and no more.",
        "The most general result in the paper concerns symmetric functions, whose value depends only on how many input bits are 1, not on which ones. OR, AND, parity and majority are all symmetric. For such a function, write fk for its value when exactly k bits are 1, and define Γ(f) as the smallest value of |2k − N + 1| over the places where fk changes to fk+1. Γ measures how far from the middle the function's first switch sits. The paper's Theorem 4.10 shows that the bounded-error quantum query complexity of any non-constant symmetric f is Θ(√(N(N − Γ(f)))), using an earlier result of Paturi on approximate degree, and that exact and zero-error complexity are Θ(N).",
        "The formula says something intuitive. If the function switches near k = 0, as OR does, the algorithm only has to find one marked item and Grover-style search gives a square-root saving. If it switches near the middle, as majority does, the algorithm must estimate a count to within one, and no square-root trick helps. The worked example puts numbers on this.",
        "A Θ bound hides constant factors, so these formulas describe how the cost scales with N, not an exact number of queries. That is the normal currency of the field and the right one for asking whether a quantum speed-up exists at all.",
      ],
      table: {
        caption: "Query complexity of four basic functions on N bits, from Table 1 of Beals, Buhrman, Cleve, Mosca and de Wolf (classical deterministic D(f) is N for all four)",
        head: ["Function", "Quantum exact QE", "Quantum zero-error", "Quantum bounded-error Q2"],
        rows: [
          ["OR", "N", "N", "Θ(√N)"],
          ["AND", "N", "N", "Θ(√N)"],
          ["PARITY", "N/2", "N/2", "N/2"],
          ["MAJORITY", "Θ(N)", "Θ(N)", "Θ(N)"],
        ],
      },
      worked: {
        title: "Using Γ(f) to compare four symmetric functions on N = 1,001 bits",
        steps: [
          "OR switches between k = 0 and k = 1. Γ = |2×0 − 1001 + 1| = 1,000, so N − Γ = 1 and √(1001 × 1) ≈ 31.6. The bounded-error cost scales like √N, the Grover rate.",
          "“At least 10 ones” switches between k = 9 and k = 10. Γ = |18 − 1000| = 982, so N − Γ = 19 and √(1001 × 19) = √19,019 ≈ 137.9.",
          "“At least 100 ones” switches between k = 99 and k = 100. Γ = |198 − 1000| = 802, so N − Γ = 199 and √(1001 × 199) ≈ 446.3.",
          "Majority (at least 501 ones) switches between k = 500 and k = 501. Γ = |1000 − 1000| = 0, so √(1001 × 1001) = 1,001. The quantum cost scales like N, with no asymptotic saving over reading every bit.",
          "Reading: the closer the threshold sits to the middle, the smaller Γ, and the less a quantum computer helps. Each figure gives the scaling up to a constant factor, not an exact count.",
        ],
      },
    },
    {
      heading: "No exponential speed-up for total functions, and what that left open",
      paras: [
        "The headline result of the 1998 paper is a limit. Deutsch–Jozsa and Simon had shown exponential quantum savings in the query model, but both work on partial functions: the input is promised to have a special structure, constant-or-balanced or XOR-periodic. The arXiv abstract states that such exponential speed-ups are impossible for any total function, one defined on all 2^N inputs. If a bounded-error quantum algorithm computes a total f with T queries, a classical deterministic algorithm computes it exactly with O(T^6) queries.",
        "The paper's Theorem 5.4 makes the constant explicit: D(f) ≤ 4096 × Q2(f)^6. For monotone functions it proves D(f) ≤ 256 × Q2(f)^4, for exact algorithms D(f) ≤ 32 × QE(f)^4, and for symmetric functions D(f) = O(Q2(f)²). The proof goes through block sensitivity, a measure of how many disjoint groups of bits can each flip the function's value; Theorem 4.13 shows Q2(f) ≥ √(bs(f)/16), and classical results then connect block sensitivity and degree to deterministic query cost.",
        "This is a polynomial relationship, so it does not rule out large quantum savings. A sixth-power gap would turn a classical cost of one trillion queries into a quantum cost of about one hundred. What it rules out is the kind of exponential gap that makes factoring look hard classically and easy quantumly. The lesson for algorithm designers is that exponential quantum speed-ups need structure, a promise on the input, and the paper made that statement precise in the query model.",
        "The paper was candid about what it did not settle: “We do not know if the O(Q₂(f)⁶)-relation is tight.” The question stayed open for over two decades. In October 2020 Scott Aaronson, Shalev Ben-David, Robin Kothari, Shravas Rao and Avishay Tal posted a proof, building on Hao Huang's sensitivity theorem, that deg(f) = O(Q(f)²) and hence D(f) = O(Q(f)^4) for all total functions. Their paper notes that this quartic relation is the best possible up to logarithmic factors, because an earlier separation by Ambainis and co-authors achieves a quartic gap. So the shape of the answer the 1998 paper asked for is now known, with exponent 4 rather than 6.",
        "A second limit belongs to the method rather than the paper. Polynomial degree bounds are not always tight. Andris Ambainis later showed that degree arguments are not always tight, finding functions whose quantum query complexity sits well above their degree, and his adversary method, refined into the general adversary bound, became the other standard lower bound tool. The two methods are now taught side by side, and de Wolf's lecture notes cover both.",
      ],
    },
    {
      heading: "Communication complexity: Alice, Bob and the price of a conversation",
      paras: [
        "The second model in de Wolf's thesis title is communication complexity. Alice holds an n-bit string x and Bob holds an n-bit string y. They want to compute some function f(x, y), and the only cost is how many bits, or in the quantum case qubits, they exchange. Local computation is free. The model captures any situation where data sits in two places: two data centres, two halves of a chip, or two halves of a proof.",
        "Two facts frame what quantum communication can and cannot do. Holevo's theorem says that a qubit cannot carry more than one bit of classical information, and de Wolf's 2002 survey notes that sending n classical bits without prior entanglement needs n qubits, and with unlimited shared entanglement still at least n/2. Superdense coding shows that the factor of 2 is reachable: one qubit plus one shared entangled pair carries two bits. So for simply transmitting data, quantum communication gives at most a factor-2 saving.",
        "Computing a function is different from transmitting data. Alice and Bob do not need to learn each other's inputs, only one bit of output, and here quantum protocols can be dramatically cheaper. The survey, written at Berkeley and dated 3 August 2002, collects the known separations. They range from quadratic to exponential, and they come with matching tools for proving lower bounds, such as the bound Q(f) ≥ ½ log rank(f) for exact quantum protocols, where rank is the rank of the matrix whose (x, y) entry is f(x, y).",
        "The table gathers the main figures as the survey reports them. Read it with care: some rows compare exact protocols, some bounded-error, and one compares simultaneous-message protocols, where Alice and Bob each send a single message to a referee and do not talk to each other.",
      ],
      table: {
        caption: "Quantum versus classical communication for some problems on n-bit inputs, as summarised in de Wolf's 2002 survey “Quantum Communication and Complexity”",
        head: ["Problem and setting", "Classical cost", "Quantum cost", "Gap"],
        rows: [
          ["Distributed Deutsch–Jozsa, exact", "Ω(n) bits (deterministic)", "O(log n) qubits", "Exponential, needs a promise"],
          ["Raz's promise problem, bounded error", "Ω(n^(1/4)/log n) bits", "O(log n) qubits", "Exponential, needs a promise"],
          ["Disjointness, bounded error", "Ω(n) bits", "O(√n log n) qubits", "Roughly quadratic"],
          ["Equality, simultaneous messages", "Ω(√n) bits", "O(log n) qubits", "Exponential"],
          ["Inner product, bounded error", "Ω(n) bits", "Ω(n) qubits", "None up to constants"],
        ],
      },
    },
    {
      heading: "Turning a search algorithm into a protocol",
      paras: [
        "The disjointness row of the table comes from a paper by Buhrman, Cleve and Wigderson, de Wolf's supervisor and two of his frequent co-authors. Disjointness asks whether there is a position i where both xi = 1 and yi = 1, that is, whether two sets, written as bit strings, overlap. It is the classic hard problem of classical communication complexity: the survey records that deterministic protocols need n + 1 bits and bounded-error randomised ones Ω(n).",
        "The quantum protocol simulates Grover's search. Alice runs the search over positions i, looking for one where xi AND yi = 1. She can evaluate xi herself, but she needs Bob for yi. So for every query she sends Bob the index register, of about log n qubits, plus a little workspace; Bob applies his part of the query and sends it back. The survey states the cost as T(2 log n + 4) qubits for a T-query algorithm. With Grover's T on the order of √n, that is O(√n log n) qubits.",
        "This translation, from query algorithms to communication protocols, is one of the threads that ties de Wolf's two thesis topics together. It also works backwards. The survey shows how a communication lower bound becomes a query lower bound: because inner product needs Ω(n) quantum communication even with bounded error, a quantum query algorithm for parity cannot save more than a constant factor, matching the N/2 bound the polynomial method gives.",
        "Disjointness also has a matching quantum lower bound. Razborov proved that bounded-error quantum protocols need Ω(√n) qubits, so the Grover-based protocol is optimal up to the log factor. The survey, written just as Razborov's result appeared, includes it. The gap is therefore genuinely quadratic, not exponential: for this problem quantum communication helps a lot but not without limit.",
      ],
      worked: {
        title: "Disjointness on about a million positions: Grover protocol versus the deterministic cost",
        steps: [
          "Take n = 2^20 = 1,048,576 positions, so log2 n = 20.",
          "Grover's search for a single marked item needs about (π/4)√n queries. With √n = 1,024 that is (π/4) × 1,024 ≈ 804 queries.",
          "Each query costs 2 log n + 4 = 2 × 20 + 4 = 44 qubits of communication in the survey's accounting: the index register goes to Bob and comes back.",
          "Total: about 804 × 44 ≈ 35,400 qubits.",
          "A deterministic classical protocol needs n + 1 = 1,048,577 bits, according to the survey. The quantum protocol uses about 3.4 per cent of that.",
          "Caveats: the quantum figure is for bounded error and assumes a single overlap; when the number of overlaps is unknown, a version of Grover with a few extra rounds is used. Randomised classical protocols also need Ω(n) bits, but the survey gives no constant, so only the deterministic figure is compared exactly here.",
        ],
      },
    },
    {
      heading: "Quantum fingerprinting",
      paras: [
        "On 1 February 2001 Buhrman, Cleve, Watrous and de Wolf posted “Quantum fingerprinting”, published in Physical Review Letters later that year. The setting is the simultaneous message model. Alice and Bob each hold an n-bit string, they cannot talk to each other and share no randomness, and each sends one message to a referee who must decide whether the strings are equal.",
        "Classically, the abstract explains, short fingerprints are possible if the parties share a random key, but not if they only have independent randomness. The survey gives the classical cost without shared randomness as Ω(√n) bits. The paper shows that quantum fingerprints can be exponentially shorter than the strings, O(log n) qubits, with no entanglement or other correlation between Alice and Bob.",
        "The construction is easy to describe. Fix an error-correcting code that maps each n-bit string to an m-bit codeword so that any two different codewords disagree in close to half their positions. Alice's fingerprint is the state of log2 m qubits that spreads equal weight over all m positions, with a minus sign wherever her codeword has a 1. Two equal strings give identical states. Two different strings give states whose overlap is small, because the plus and minus signs agree on about half the positions and disagree on the other half, and those contributions nearly cancel.",
        "The referee then has to compare two unknown quantum states without knowing what either is. The tool is the swap test: an extra qubit, a Hadamard, a controlled swap of the two fingerprints and another Hadamard. It accepts with probability (1 + |⟨a|b⟩|²)/2. Identical states are always accepted. Nearly orthogonal states are accepted only about half the time, so a few independent copies push the error down quickly.",
        "The idea outlived the paper. The swap test is now a standard subroutine, and fingerprinting is one of the cleanest examples of an exponential quantum saving that needs no promise on the inputs, only a restriction on how the parties may communicate.",
      ],
      worked: {
        title: "How many qubits does a fingerprint of a million-bit string need?",
        steps: [
          "Let n = 10^6. Suppose, for illustration, a code that multiplies the length by 1,000, so m = 10^9, with any two codewords differing in 45 to 55 per cent of positions.",
          "A fingerprint lives on log2(10^9) ≈ 29.9, so 30 qubits. Compare with the Ω(√n) classical lower bound for this model, which grows like √(10^6) = 1,000 bits up to a constant.",
          "Overlap of two different fingerprints: if a fraction d of positions differ, the overlap is (1 − d) − d = 1 − 2d. For d between 0.45 and 0.55, |overlap| ≤ 0.1.",
          "Swap test on two different fingerprints: accept with probability at most (1 + 0.1²)/2 = (1 + 0.01)/2 = 0.505. On equal fingerprints: accept with probability 1.",
          "Repeat with k = 10 independent pairs of copies and accept only if all ten tests accept. Equal strings still pass with certainty; different strings slip through with probability at most 0.505^10 ≈ 0.0011.",
          "Cost: 10 copies × 30 qubits = 300 qubits from each of Alice and Bob, for strings of a million bits. The code parameters here are an assumption chosen to make the arithmetic clear, not the optimised ones from the paper.",
        ],
      },
    },
    {
      heading: "Entanglement, non-locality and communication",
      paras: [
        "Shared entanglement adds a twist. Entanglement alone cannot send a message; that is the no-signalling principle. But two parties who share entangled pairs can produce correlations no classical pair can match, which is what Bell inequalities test. A natural question is whether those correlations can reduce the communication needed to compute a function.",
        "In July 2009 Buhrman, Cleve, Serge Massar and de Wolf posted “Non-locality and Communication Complexity”, a review published in Reviews of Modern Physics. Its abstract makes two points. First, the earliest demonstrations of quantum advantage in distributed tasks came from tests of non-locality, the same experiments that probe the foundations of physics. Second, later protocols showed that entanglement “cannot be used to replace communication”, but it can reduce the amount of communication exponentially for some tasks.",
        "The review's framing goes both ways. Communication tasks give a quantitative language for non-locality: instead of asking whether a Bell inequality is violated, one can ask how many bits of classical communication would be needed to simulate the quantum correlations. And non-locality experiments can be read as tests of a communication advantage. The abstract suggests that this view might suggest new experiments on the foundations of physics.",
        "CWI's announcement of his 2011 professorship gives a related result: with colleagues, de Wolf found examples where the gap between quantum and classical correlations is nearly maximal, so that quantum systems behave about as non-classically as the rules allow. The same announcement states a research aim that runs through his career: to make quantum computing relevant to classical computer science, even if large-scale quantum computers are never built.",
        "The limits are worth stating plainly. None of this allows faster-than-light signalling. The exponential reductions hold for specially constructed functions, often with a promise on the inputs, not for ordinary data transfer, where superdense coding's factor of 2 is the ceiling.",
      ],
    },
    {
      heading: "A quantum proof of a classical theorem: locally decodable codes",
      paras: [
        "In August 2002, shortly after his Berkeley year, de Wolf and Iordanis Kerenidis posted “Exponential Lower Bound for 2-Query Locally Decodable Codes via a Quantum Argument”. His CV lists the journal version in the Journal of Computer and System Sciences in 2004. The result is entirely classical; the proof is quantum.",
        "A locally decodable code stores an n-bit message x as a longer m-bit codeword with a special property: any single message bit xi can be recovered, with good probability, by reading only a few positions of the codeword, even if a fraction of the codeword has been corrupted. Such codes matter for private information retrieval, where a user fetches one record from replicated databases without revealing which one, and for parts of complexity theory.",
        "The best-known 2-query example is the Hadamard code, and it is very long: m = 2^n. The question was whether that length is necessary. Goldreich and co-authors had shown in 2002 that linear 2-query codes must be exponentially long. Kerenidis and de Wolf proved it for all 2-query codes: m = 2^Ω(n).",
        "The argument has two steps. First, two classical queries to a codeword can be replaced by one quantum query, using the same interference trick as Deutsch's algorithm, which learns the XOR of two bits from one query. Second, a code that can be decoded with one quantum query packs n bits into a quantum state of about log m qubits from which any single bit can be recovered. Holevo-type limits on such quantum random access codes then force log m to be at least proportional to n. Translating back gives the classical bound.",
        "The same paper gave a quantum 2-server private information retrieval scheme using O(n^(3/10)) qubits, against O(n^(1/3)) bits for the best known classical 2-server scheme at the time. The pattern, moving a classical problem into the quantum world because quantum information theory has sharper tools, recurs in de Wolf's work, most visibly in the travelling salesman paper.",
      ],
      worked: {
        title: "The Hadamard code: why 2 queries suffice and why the length explodes",
        steps: [
          "Message x of n bits. For each n-bit string r, the codeword stores the bit x·r mod 2, the parity of the positions where both x and r are 1. There are 2^n strings r, so the codeword has m = 2^n bits.",
          "To decode xi, pick a random r, read the codeword at r and at r with bit i flipped, and XOR the two values. Because (x·r) XOR (x·(r ⊕ ei)) = xi, the result is xi when both positions are uncorrupted.",
          "Each of the two positions read is uniformly random. If a fraction δ of the codeword is corrupted, each read is wrong with probability at most δ, so both are clean with probability at least 1 − 2δ.",
          "With δ = 0.05, decoding succeeds with probability at least 1 − 0.1 = 0.9, whatever the adversary corrupted.",
          "The cost is length. For n = 20 message bits the codeword already has 2^20 = 1,048,576 bits. Kerenidis and de Wolf showed that every 2-query code needs length 2^Ω(n), so this blow-up is unavoidable up to the constant in the exponent.",
        ],
      },
    },
    {
      heading: "The travelling salesman polytope and the Gödel Prize",
      paras: [
        "The work for which de Wolf is now best known outside quantum computing was posted on arXiv on 3 November 2011 by Samuel Fiorini, Serge Massar, Sebastian Pokutta, Hans Raj Tiwary and de Wolf. Its conference version, “Linear vs. semidefinite extended formulations: exponential separation and strong lower bounds”, won a shared best paper award at STOC 2012. The journal version, “Exponential Lower Bounds for Polytopes in Combinatorial Optimization”, appeared in J. ACM 62(2) in 2015. It received the STOC 10-year Test of Time Award in 2022 and the Gödel Prize in 2023, shared with Thomas Rothvoss's paper on the matching polytope.",
        "The problem is classical. Linear programs, optimisation problems with linear constraints, can be solved efficiently. The travelling salesman problem asks for the shortest tour through n cities and is NP-hard. Each tour can be written as a point, and the convex hull of all tour points is a polytope; optimising a linear cost over it is the TSP. That polytope has an enormous number of facets, so writing it down directly is hopeless. But a polytope with many facets can sometimes be the shadow, or projection, of a higher-dimensional polytope with few facets, called an extended formulation. If the TSP polytope had a small one, TSP could be solved by linear programming. As de Wolf put it in CWI's prize announcement, “since the 1980s researchers have been trying to write down a small linear program for TSP.”",
        "Mihalis Yannakakis showed around 1988 that symmetric extended formulations, ones that treat all cities alike, must be exponentially large, and linked the size of an extended formulation to a communication-style factorisation of a matrix. Whether non-symmetric formulations could be small was the question the arXiv abstract calls a 20-year-old problem. The answer is no: there is no polynomial-size extended formulation for the TSP polytope, symmetric or not, and the same holds for the cut and stable set polytopes. The SIGACT citation describes the method as communication complexity techniques following Yannakakis's framework.",
        "The quantum part is the route to the proof. The abstract says the results come from a new connection between one-way quantum communication protocols and semidefinite programming reformulations of linear programs. Quantum protocols naturally produce the kind of factorisation that semidefinite formulations need, and comparing what quantum and classical protocols can do on a well-chosen matrix gave both an exponential separation between linear and semidefinite formulations and the lower bound for TSP.",
        "The limits are clear. The result does not show that P differs from NP; it rules out one approach, small linear programs, regardless of how they are built. Other algorithmic ideas are untouched. Rothvoss then showed that even the perfect matching polytope, for a problem solvable in polynomial time, has exponential extension complexity, which is why the two papers shared the prize.",
      ],
      table: {
        caption: "Number of distinct tours, (n − 1)!/2, for a symmetric travelling salesman problem on n cities; each tour is one vertex of the TSP polytope",
        head: ["Cities n", "Distinct tours"],
        rows: [
          ["5", "12"],
          ["10", "181,440"],
          ["15", "43,589,145,600"],
          ["20", "60,822,550,204,416,000"],
        ],
      },
    },
    {
      heading: "Lecture notes and the teaching of the field",
      paras: [
        "De Wolf has taught quantum computing at the University of Amsterdam and through the Dutch MasterMath programme in 2011, 2013, 2015 and every year from 2017 to 2025, with two runs in 2023, according to his CV. His “Quantum Computing: Lecture Notes” went on arXiv on 19 July 2019. The abstract says the first version dates from 2011 and has been extended and improved since; version 6 is dated 27 August 2026. His homepage says he updates them about once a year.",
        "The notes take a theoretical computer science view. Chapters 1 to 10 cover the circuit model and the main algorithms: Deutsch–Jozsa, Simon, Shor and the hidden subgroup problem, Grover, quantum walks, Hamiltonian simulation and HHL. Chapters 11 to 14 cover complexity theory, 15 to 18 the distributed Alice-and-Bob settings, and later chapters quantum machine learning, stabilizer states and Clifford circuits, and quantum error correction. An appendix gives the needed linear algebra, and every chapter has exercises with hints for some in an appendix.",
        "The structure tracks his research. The query model and the polynomial method appear in the complexity chapters, the communication model and fingerprinting in the distributed ones. For a reader who wants to go from this profile to the mathematics, the notes are free and written by one of the people who proved many of the results.",
        "His CV lists mini-courses from Warsaw and Riga in 2010 to Zurich in 2025, and supervision of nine PhD theses between 2006 and 2024, with another student expected to finish in 2026.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "The polynomial method for quantum query lower bounds",
      year: "1998",
      description:
        "With Beals, Buhrman, Cleve and Mosca, he showed that after T queries a quantum algorithm's acceptance probability is a polynomial of degree at most 2T. Lower bounds on polynomial degree therefore become lower bounds on queries. The paper fixed the exact, zero-error and bounded-error quantum complexity of OR, AND and parity, and characterised all symmetric functions up to constant factors.",
    },
    {
      title: "No exponential quantum speed-up for total functions",
      year: "1998",
      description:
        "The same paper proved D(f) ≤ 4096 × Q2(f)^6 for every total Boolean function, so exponential quantum savings in the query model need a promise on the input. It asked whether the sixth power was tight; in 2020 Aaronson, Ben-David, Kothari, Rao and Tal improved it to the fourth power, which is optimal up to log factors.",
    },
    {
      title: "Quantum fingerprinting",
      year: "2001",
      description:
        "With Buhrman, Cleve and Watrous, he showed that n-bit strings can be given quantum fingerprints of O(log n) qubits that a referee can compare with the swap test, without shared randomness or entanglement. This gives an exponential quantum saving for equality in the simultaneous message model, where classical protocols need Ω(√n) bits.",
    },
    {
      title: "Quantum arguments for classical lower bounds",
      year: "2002",
      description:
        "With Iordanis Kerenidis, he proved that every 2-query locally decodable code needs exponential length, a classical statement previously known only for linear codes. The proof replaces two classical queries with one quantum query and applies limits on quantum random access codes. The paper also gave a quantum private information retrieval scheme beating the best known classical one.",
    },
    {
      title: "Non-locality and communication complexity",
      year: "2009",
      description:
        "With Buhrman, Cleve and Massar, he wrote a Reviews of Modern Physics survey linking Bell-type non-locality tests to quantum communication complexity. It explains why entanglement cannot replace communication but can, for some tasks, cut the communication needed exponentially, and treats the communication needed to simulate quantum correlations as a quantitative measure of non-locality.",
    },
    {
      title: "Exponential lower bounds for linear programs for TSP",
      year: "2012",
      description:
        "With Fiorini, Massar, Pokutta and Tiwary, he proved that no polynomial-size linear program projects onto the travelling salesman polytope, answering a question of Yannakakis. The proof used a link between one-way quantum communication and semidefinite reformulations. It won the STOC 2012 best paper award, the 2022 Test of Time Award and a share of the 2023 Gödel Prize.",
    },
  ],
  honors: [
    { year: "1995", name: "Best Paper Award, NAIC'95 (Dutch AI conference), with S.-H. Nienhuys-Cheng" },
    { year: "2003", name: "ERCIM Cor Baayen Award" },
    { year: "2012", name: "Best Paper Award, ACM STOC 2012 (shared)" },
    { year: "2022", name: "ACM STOC 10-year Test of Time Award (shared)" },
    { year: "2023", name: "Gödel Prize (shared), awarded by ACM SIGACT and EATCS" },
  ],
  publications: [
    {
      title: "Quantum Lower Bounds by Polynomials (with R. Beals, H. Buhrman, R. Cleve, M. Mosca)",
      year: "1998",
      venue: "arXiv quant-ph/9802049; journal version in Journal of the ACM, 2001",
      url: "https://arxiv.org/abs/quant-ph/9802049",
    },
    {
      title: "Quantum fingerprinting (with H. Buhrman, R. Cleve, J. Watrous)",
      year: "2001",
      venue: "arXiv quant-ph/0102001; Physical Review Letters (DOI 10.1103/PhysRevLett.87.167902)",
      url: "https://arxiv.org/abs/quant-ph/0102001",
    },
    {
      title: "Exponential Lower Bound for 2-Query Locally Decodable Codes via a Quantum Argument (with I. Kerenidis)",
      year: "2002",
      venue: "arXiv quant-ph/0208062; journal version in Journal of Computer and System Sciences, 2004",
      url: "https://arxiv.org/abs/quant-ph/0208062",
    },
    {
      title: "Quantum Communication and Complexity (survey)",
      year: "2002",
      venue: "Preprint dated 3 August 2002, author's homepage",
      url: "https://homepages.cwi.nl/~rdewolf/publ/qc/qccsurvey.pdf",
    },
    {
      title: "Non-locality and Communication Complexity (with H. Buhrman, R. Cleve, S. Massar)",
      year: "2009",
      venue: "arXiv 0907.3584; Reviews of Modern Physics (DOI 10.1103/RevModPhys.82.665)",
      url: "https://arxiv.org/abs/0907.3584",
    },
    {
      title: "Exponential Lower Bounds for Polytopes in Combinatorial Optimization (with S. Fiorini, S. Massar, S. Pokutta, H. R. Tiwary)",
      year: "2011",
      venue: "arXiv 1111.0837; STOC 2012; Journal of the ACM 62(2), 2015",
      url: "https://arxiv.org/abs/1111.0837",
    },
    {
      title: "Quantum Computing: Lecture Notes",
      year: "2019",
      venue: "arXiv 1907.09415 (version 6, August 2026)",
      url: "https://arxiv.org/abs/1907.09415",
    },
  ],
  legacy: [
    "The polynomial method is one of the two standard ways to prove that a quantum algorithm cannot do better, the other being the adversary method. Courses on quantum algorithms teach it early, because it explains in a few lines why Grover's search is optimal and why parity gains only a factor of 2. The question it left open, how far apart quantum and classical query complexity can be for total functions, was settled at the fourth power in 2020, more than twenty years after the 1998 paper posed it.",
    "Quantum communication complexity grew from a handful of examples in the 1990s into a field with its own lower bound techniques, surveys and textbook chapters. De Wolf's 2002 survey and the 2009 Reviews of Modern Physics article with Buhrman, Cleve and Massar are two of the standard entry points. Quantum fingerprinting gave the field one of its cleanest exponential separations and helped make the swap test a standard tool.",
    "A distinctive part of his legacy is the use of quantum reasoning to prove classical theorems. The locally decodable code bound and the travelling salesman result both concern ordinary classical objects, codes and linear programs, and both proofs pass through quantum information theory. The Gödel Prize recognised a result in combinatorial optimisation, not a quantum algorithm, which shows that this line of thinking reaches well beyond quantum computing.",
    "His lecture notes, first written in 2011 and updated about once a year, have become a widely used free text for theoretical courses, and through the Quantum Software Consortium and CWI's Algorithms & Complexity group he now helps direct one of Europe's larger theory-oriented quantum computing communities.",
  ],
  misconceptions: [
    {
      myth: "The polynomial method shows that quantum computers cannot beat classical ones.",
      fact: "It shows a limit, not an absence of speed-up. For total functions in the query model, quantum savings are at most polynomial, sixth power in the 1998 paper and fourth power since 2020. Grover's quadratic saving survives, and exponential savings remain possible for problems with a promise, such as Simon's problem, or outside the query model.",
    },
    {
      myth: "Shared entanglement lets Alice and Bob skip communication altogether.",
      fact: "The 2009 review with Buhrman, Cleve and Massar states that entanglement cannot replace communication. It can reduce the amount needed, sometimes exponentially, for specific functions. Sending raw data gains at most a factor of 2, through superdense coding.",
    },
    {
      myth: "The 2023 Gödel Prize was for a quantum algorithm.",
      fact: "The prize-winning paper proves that linear programs describing the travelling salesman polytope must be exponentially large, a classical result in combinatorial optimisation. Quantum communication enters only as a tool in the proof; the SIGACT citation does not mention quantum computing at all.",
    },
    {
      myth: "Quantum fingerprinting needs entangled particles shared between the parties.",
      fact: "The 2001 abstract stresses the opposite: the quantum fingerprints are exponentially shorter than the strings even with no correlations or entanglement between the parties who prepare them. The referee compares the two states with a swap test.",
    },
  ],
  faq: [
    {
      q: "Who is Ronald de Wolf?",
      a: "Ronald de Wolf is a Dutch theoretical computer scientist, born in 1973 in Zaandam. He is a tenured senior researcher at CWI in Amsterdam, where he has led the Algorithms & Complexity group since November 2023, and a part-time full professor at the University of Amsterdam's Institute for Logic, Language and Computation since 2011. His research is on quantum computing and complexity theory, especially lower bounds for quantum query algorithms and quantum communication complexity.",
    },
    {
      q: "What is the polynomial method in quantum computing?",
      a: "It is a technique for proving that no quantum algorithm can compute a function with fewer than a certain number of queries. After T queries, every amplitude of the algorithm's state is a polynomial in the input bits of degree at most T, so the acceptance probability has degree at most 2T. If a function cannot be represented, or approximated, by a polynomial of low degree, it cannot be computed with few queries. The method was introduced in a 1998 paper by Beals, Buhrman, Cleve, Mosca and de Wolf.",
    },
    {
      q: "Why does the polynomial method show that Grover's algorithm is optimal?",
      a: "Searching for a marked item is the OR function: is any bit equal to 1? Any polynomial that approximates OR within 1/3 on all N-bit inputs must have degree on the order of √N, a result from approximation theory used in the 1998 paper. Since a T-query algorithm gives a polynomial of degree 2T, it needs on the order of √N queries. Grover's algorithm uses about (π/4)√N, so no quantum algorithm can do better by more than a constant factor.",
    },
    {
      q: "What is a total function, and why does it matter for quantum speed-ups?",
      a: "A total Boolean function is defined on every possible input string, with no promise about which inputs can occur. The 1998 paper proved that for total functions, a bounded-error quantum algorithm with T queries can be replaced by a deterministic classical one with O(T^6) queries, later improved to O(T^4). So exponential query savings, like those of Deutsch–Jozsa and Simon, only appear for partial functions, where the input is promised to have special structure.",
    },
    {
      q: "What is quantum communication complexity?",
      a: "It is the study of how many qubits two parties, each holding part of the input, must exchange to compute a function of both inputs. Local computation is free; only communication counts. Holevo's theorem limits plain data transfer to at most a factor-2 saving, but for computing functions the savings can be quadratic, as for disjointness, or exponential, as for some promise problems and for equality when the parties send simultaneous messages to a referee.",
    },
    {
      q: "What is quantum fingerprinting?",
      a: "It is a scheme from 2001 by Buhrman, Cleve, Watrous and de Wolf in which each n-bit string is replaced by a quantum state of O(log n) qubits. A referee who receives two such fingerprints can tell, with high probability, whether the original strings were equal, using the swap test. Classical fingerprints of comparable size need a shared random key; without one, the classical cost is Ω(√n) bits.",
    },
    {
      q: "What did the Gödel Prize paper prove?",
      a: "Fiorini, Massar, Pokutta, Tiwary and de Wolf proved that there is no polynomial-size linear program whose solutions project onto the travelling salesman polytope, even if the program does not treat all cities symmetrically. The same holds for the cut and stable set polytopes. This closed a question posed by Yannakakis about twenty years earlier. The proof used a connection between one-way quantum communication and semidefinite reformulations of linear programs. It shared the 2023 Gödel Prize with Thomas Rothvoss's paper on the matching polytope.",
    },
    {
      q: "Does the travelling salesman result prove that P is not equal to NP?",
      a: "No. It rules out one specific strategy, describing the travelling salesman polytope with a small linear program, however cleverly built. It says nothing about other algorithmic approaches. Rothvoss's companion result shows that even the matching polytope, for a problem that is solvable in polynomial time, needs an exponentially large linear program, which makes clear that this kind of bound is about linear programs, not about computational difficulty in general.",
    },
    {
      q: "Where did Ronald de Wolf study?",
      a: "According to his CV, he studied computer science and philosophy at Erasmus University Rotterdam, earning master's degrees cum laude in both, in June 1996 and July 1997. His computer science thesis was on inductive logic programming and his philosophy thesis on philosophical applications of computational learning theory. He then did a PhD at CWI and the University of Amsterdam from 1997 to 2001, supervised by Harry Buhrman and Paul Vitányi, and defended it cum laude on 6 September 2001.",
    },
    {
      q: "Are Ronald de Wolf's quantum computing lecture notes free?",
      a: "Yes. “Quantum Computing: Lecture Notes” is on arXiv as 1907.09415. The notes come from a Master's course taught from a theoretical computer science point of view, first written in 2011 and updated about once a year, with version 6 dated August 2026. They cover the main algorithms, complexity theory, communication settings, quantum machine learning, stabilizer circuits and error correction, with exercises in every chapter and a linear algebra appendix.",
    },
  ],
  famousQuote: {
    text: "The proof combines geometry, combinatorics, and even a connection with quantum communication theory.",
    source: "Ronald de Wolf, quoted by CWI on the 2023 Gödel Prize, 22 May 2023",
  },
  related: [
    { label: "Query complexity", href: "/dictionary/query-complexity" },
    { label: "Quantum oracle", href: "/dictionary/quantum-oracle" },
    { label: "Grover's algorithm", href: "/algorithms/grovers-algorithm" },
    { label: "Deutsch–Jozsa algorithm", href: "/algorithms/deutsch-jozsa" },
    { label: "Simon's algorithm", href: "/algorithms/simons-algorithm" },
    { label: "Swap test", href: "/algorithms/swap-test" },
    { label: "Quantum random access coding", href: "/algorithms/quantum-random-access-coding" },
    { label: "Quantum nonlocality", href: "/dictionary/quantum-nonlocality" },
    { label: "Quantum complexity theory", href: "/learn/quantum-complexity-theory" },
    { label: "Oracle separation", href: "/dictionary/oracle-separation" },
  ],
  relatedPeople: ["lov-grover", "andris-ambainis", "umesh-vazirani", "scott-aaronson", "alexander-holevo", "richard-jozsa"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Ronald de Wolf, homepage at CWI",
      url: "https://homepages.cwi.nl/~rdewolf/",
      note: "Current positions (CWI senior researcher, part-time professor at ILLC, QuSoft, 20% at Google Research, chair of the Quantum Software Consortium executive board since 2023), PhD 2001, prizes, editorial roles, the 1997 book and research interests.",
    },
    {
      title: "Curriculum vitae of Ronald de Wolf (PDF, July 2025)",
      url: "https://homepages.cwi.nl/~rdewolf/cvdewolf.pdf",
      note: "Birth date 28 January 1973 in Zaandam, Dutch nationality, Rotterdam master's degrees with dates, theses and advisors, PhD dates and supervisors, employment dates, grants (Talent, Veni, Vidi, ERC, Gravitation), awards, editorial and committee service, teaching and PhD students.",
    },
    {
      title: "prof. dr. R.M. de Wolf, Album Academicum, University of Amsterdam",
      url: "https://albumacademicum.uva.nl/en/id/id052099",
      note: "Full name, birth year 1973 and birthplace Netherlands, PhD with distinction on 6 September 2001 with supervisors Vitányi and Buhrman, the chair from 1 March 2011, and the inaugural lecture of 20 September 2012.",
    },
    {
      title: "Ronald de Wolf appointed professor at University of Amsterdam, CWI news, March 2011",
      url: "https://www.cwi.nl/en/news/ronald-de-wolf-appointed-professor-at-university-of-amsterdam/",
      note: "Appointment from 1 March 2011, one day a week, research aims including near-maximal quantum versus classical correlation gaps, career summary, the 2003 Cor Baayen Award description and the 600,000 euro Vidi grant of 2008.",
    },
    {
      title: "Prestigious Gödel Prize for Ronald de Wolf, CWI news, 22 May 2023",
      url: "https://www.cwi.nl/en/news/goedel-prize-for-ronald-de-wolf/",
      note: "Prize details, presentation at STOC 2023 in Orlando, the paper's titles and co-authors, de Wolf's quoted explanation of the TSP result (source of the quotations used), the 2013 ERC grant and the award committee.",
    },
    {
      title: "2023 Gödel Prize citation, ACM SIGACT",
      url: "https://www.sigact.org/prizes/gödel/citation2023.html",
      note: "The two prize-winning papers with authors and venues (STOC 2012, J. ACM 62(2) 2015; Rothvoss STOC 2014, J. ACM 2017) and the citation's description of the methods.",
    },
    {
      title: "Quantum Lower Bounds by Polynomials, arXiv abstract",
      url: "https://arxiv.org/abs/quant-ph/9802049",
      note: "Authors, submission on 18 February 1998 and later versions, and the abstract's claims: no exponential speed-up for total functions, the O(T^6) relation, and tight bounds for symmetric functions and for AND, OR and PARITY.",
    },
    {
      title: "Quantum Lower Bounds by Polynomials, arXiv full text (PDF)",
      url: "https://arxiv.org/pdf/quant-ph/9802049",
      note: "Lemmas 4.1 and 4.2 on polynomial degree, Table 1 for OR, AND, PARITY and MAJORITY, Theorem 4.10 with Γ(f), Theorem 4.13 on block sensitivity, the constants 4096, 256 and 32 in Section 5, and the open question about tightness.",
    },
    {
      title: "Quantum fingerprinting, arXiv abstract",
      url: "https://arxiv.org/abs/quant-ph/0102001",
      note: "Authors and affiliations, submission on 1 February 2001, the PRL DOI, and the abstract's claims on exponentially shorter quantum fingerprints without shared correlations and the equality separation in the simultaneous message model.",
    },
    {
      title: "Exponential Lower Bound for 2-Query Locally Decodable Codes via a Quantum Argument, arXiv abstract",
      url: "https://arxiv.org/abs/quant-ph/0208062",
      note: "Authors, submission on 9 August 2002, the 2^Ω(n) length bound for all 2-query LDCs, the reduction from two classical queries to one quantum query, and the O(n^(3/10)) qubit PIR scheme versus O(n^(1/3)) classical bits.",
    },
    {
      title: "Quantum Communication and Complexity, survey by Ronald de Wolf (PDF)",
      url: "https://homepages.cwi.nl/~rdewolf/publ/qc/qccsurvey.pdf",
      note: "Berkeley affiliation and 3 August 2002 date, Holevo limits, superdense coding, the T(2 log n + 4) simulation of query algorithms, and the classical and quantum costs for disjointness, distributed Deutsch–Jozsa, Raz's problem, inner product, equality and fingerprinting.",
    },
    {
      title: "Non-locality and Communication Complexity, arXiv abstract",
      url: "https://arxiv.org/abs/0907.3584",
      note: "Authors, submission on 21 July 2009, Reviews of Modern Physics DOI, and the abstract's statements that entanglement cannot replace communication but can reduce it exponentially.",
    },
    {
      title: "Exponential Lower Bounds for Polytopes in Combinatorial Optimization, arXiv abstract",
      url: "https://arxiv.org/abs/1111.0837",
      note: "Authors, submission on 3 November 2011 and version 5 of 13 March 2015, the 20-year-old Yannakakis problem, the TSP, cut and stable set polytope results, and the link between one-way quantum communication and semidefinite reformulations.",
    },
    {
      title: "Quantum Computing: Lecture Notes, arXiv abstract",
      url: "https://arxiv.org/abs/1907.09415",
      note: "First submission on 19 July 2019, version 6 of 27 August 2026, origin in a 2011 Master's course, and the chapter structure described in the abstract.",
    },
    {
      title: "Degree vs. Approximate Degree and Quantum Implications of Huang's Sensitivity Theorem, arXiv (PDF)",
      url: "https://arxiv.org/pdf/2010.12629",
      note: "Authors, October 2020 preprint, the D(f) = O(Q(f)^4) result improving the O(Q(f)^6) bound of Beals et al., and the statement that the quartic relation is optimal up to log factors.",
    },
  ],
};
