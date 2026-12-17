import type { Person } from "../people";

export const person: Person = {
  slug: "john-watrous",
  name: "John Watrous",
  nationality: "Not stated in the sources we opened",
  field: "Theoretical computer science: quantum complexity theory, quantum interactive proofs and the mathematics of quantum information",
  affiliations: [
    "Institute for Quantum Computing (IQC), University of Waterloo: Director, Education and Training (from 2026)",
    "IBM: Technical Director for Quantum Education (2022–2025)",
    "Institute for Quantum Computing, University of Waterloo: Interim Executive Director (2021–2022)",
    "University of Waterloo, IQC and School of Computer Science: Associate Professor (2006–2012), Professor (2012–2021)",
    "University of Calgary, Department of Computer Science: Assistant Professor (1999–2003), Associate Professor (2003–2006)",
    "Université de Montréal: Postdoctoral Fellow (1998–1999)",
    "University of Wisconsin–Madison (MS 1995, PhD 1998, advisor Eric Bach)",
    "State University of New York at Stony Brook (BS in Computer Science and Mathematics, 1992)",
  ],
  era: "modern",
  shortBio:
    "Computer scientist at Waterloo’s IQC, formerly IBM’s education lead, known for quantum interactive proofs, QIP = PSPACE and The Theory of Quantum Information.",
  whyTheyMatter:
    "John Watrous asked how much a quantum message can help someone check a claim they cannot verify alone. In 1999 he showed that quantum interaction lets a verifier check every PSPACE problem in a constant number of rounds, which classical interaction is not believed to allow. With Alexei Kitaev he showed every such proof can be squeezed into three messages and solved by semidefinite programming. Ten years later, with Rahul Jain, Zhengfeng Ji and Sarvagya Upadhyay, he proved QIP = PSPACE: quantum messages do not enlarge the set of checkable problems at all. He also showed how zero-knowledge proofs can survive quantum attackers, wrote a standard graduate text, and built IBM’s free 16-lesson course on quantum computing.",
  life: [
    { year: "1992", event: "Completes a BS in Computer Science and Mathematics at the State University of New York at Stony Brook." },
    { year: "1995", event: "Completes an MS in Computer Science at the University of Wisconsin–Madison. His paper “On one-dimensional quantum cellular automata” appears at FOCS 1995." },
    { year: "1998", event: "Receives his PhD in Computer Science from the University of Wisconsin–Madison, supervised by Eric Bach. Begins a one-year postdoctoral fellowship at the Université de Montréal (1998–1999)." },
    { year: "1999", event: "On 27 January posts “PSPACE has 2-round quantum interactive proof systems” on arXiv. Joins the University of Calgary as Assistant Professor of Computer Science. His paper on space-bounded quantum complexity appears in the Journal of Computer and System Sciences." },
    { year: "2000", event: "With Alexei Kitaev, presents “Parallelization, amplification, and exponential time simulation of quantum interactive proof systems” at STOC 2000. “Succinct quantum proofs for properties of finite groups” appears at FOCS 2000." },
    { year: "2002", event: "Holds a Tier II Canada Research Chair in Quantum Computing, 2002–2006." },
    { year: "2003", event: "Promoted to Associate Professor at the University of Calgary. The journal version of his constant-round quantum interactive proof result appears in Theoretical Computer Science." },
    { year: "2005", event: "On 3 November posts “Zero-knowledge against quantum attacks” on arXiv; a preliminary version appears at STOC 2006 and the journal version in SIAM Journal on Computing in 2009." },
    { year: "2006", event: "Moves to the University of Waterloo as Associate Professor in the Institute for Quantum Computing and the School of Computer Science." },
    { year: "2009", event: "Named a David R. Cheriton Faculty Fellow (2009–2012). On 29 January posts “Semidefinite programs for completely bounded norms”. With Jain and Upadhyay shows two-message quantum interactive proofs are in PSPACE (FOCS 2009). On 27 July, with Jain, Ji and Upadhyay, posts “QIP = PSPACE”; IQC announces it on 19 August." },
    { year: "2011", event: "“QIP = PSPACE” appears in the Journal of the ACM, after a preliminary version at STOC 2010." },
    { year: "2012", event: "Promoted to Professor at IQC and the School of Computer Science, Waterloo." },
    { year: "2016", event: "Receives the University of Waterloo Faculty of Mathematics Award for Distinction in Teaching. On 5 October, with Thomas Vidick, posts the survey “Quantum Proofs”." },
    { year: "2018", event: "Cambridge University Press publishes The Theory of Quantum Information in April." },
    { year: "2021", event: "Becomes Interim Executive Director of IQC, a post he holds into 2022." },
    { year: "2022", event: "Joins IBM as Technical Director for Quantum Education (2022–2025); the first part of his video course launches in October 2022, according to IBM." },
    { year: "2025", event: "IBM reports on 21 May that the four-course, 16-lesson series is complete. On 15 July he posts the full course as “Understanding Quantum Information and Computation” on arXiv." },
    { year: "2026", event: "On 4 February IQC announces his appointment as Director of Education and Training, with responsibility for a new one-year course-based master’s programme in development." },
  ],
  story: [
    {
      heading: "From Stony Brook to Wisconsin",
      paras: [
        "Watrous studied computer science and mathematics together as an undergraduate at the State University of New York at Stony Brook, finishing a BS in 1992. He then went to the University of Wisconsin–Madison, where he took an MS in Computer Science in 1995 and a PhD in 1998. The author note in Theory of Computing records that his doctoral supervisor was Eric Bach. His papers from the start read as computer science, with precise definitions of machines and resources, but the objects being computed with are quantum states.",
        "His earliest listed paper is “On one-dimensional quantum cellular automata”, presented at the FOCS conference in 1995, the year of his master’s degree. A cellular automaton is a row of cells that all update at once by the same local rule. Asking what the quantum version should be is harder than it looks, because the global update must stay unitary, and a careless local rule can break that. The question is about modelling: what is the right definition of a quantum machine with only local, uniform interactions?",
        "His next topic was space. “Space-bounded quantum complexity” appeared in preliminary form at the Computational Complexity Conference in 1998 and in the Journal of Computer and System Sciences in 1999, followed by “On the complexity of simulating space-bounded quantum computations” (FOCS 1999, journal version 2003). These papers ask how much memory, rather than time, a quantum computer needs, and how well classical machines can imitate a memory-limited quantum one. The 2009 IQC news article on QIP = PSPACE looks back on this period and says that about a decade earlier Watrous had shown that PSPACE and its quantum analogue QPSPACE coincide: polynomial memory buys the same power whether it is quantum or classical. That idea, that a quantum resource can turn out to be no stronger than its classical counterpart once you look at the right measure, came back in his best-known result ten years later.",
        "His doctorate ended a few years after Shor’s factoring algorithm, which the 2009 IQC article credits with sparking wide interest in quantum computing. Interactive proofs were by then a central topic in classical complexity theory, and the question he turned to next was what happens to an interactive proof when the messages are quantum.",
      ],
    },
    {
      heading: "Montréal, Calgary and the first quantum interactive proofs",
      paras: [
        "After the PhD, Watrous spent 1998–1999 as a postdoctoral fellow at the Université de Montréal. His IQC profile places the fellowship in the Laboratoire d’Informatique Théorique et Quantique, and its positions table names the Département d’informatique et de recherche opérationnelle; the two descriptions refer to the same year in Montréal. In 1999 he became Assistant Professor of Computer Science at the University of Calgary, and in 2003 Associate Professor.",
        "On 27 January 1999 he posted a short paper to arXiv titled “PSPACE has 2-round quantum interactive proof systems”. The journal version, in Theoretical Computer Science in 2003, is titled “PSPACE has constant-round quantum interactive proof systems”. The abstract claims two things. First, every problem in PSPACE has a quantum interactive proof with only two rounds of communication and an exponentially small, one-sided chance of error. Second, as a consequence, quantum proofs with a constant number of rounds are more powerful than classical ones, unless the polynomial-time hierarchy collapses to its second level. Complexity theorists regard such a collapse as very unlikely, so the result is strong evidence that quantum messages change what a few rounds of conversation can achieve.",
        "The next step came from a collaboration with Alexei Kitaev, then at Microsoft Research in Redmond and on leave from the Landau Institute. Their STOC 2000 paper, which gives Watrous’s address as the University of Calgary, is titled “Parallelization, amplification, and exponential time simulation of quantum interactive proof systems”. The title lists its three results, explained in a later section. One of them makes the 1999 result look natural: any quantum interactive proof, however many rounds it has, can be compressed into one with three messages.",
        "Calgary also saw “Succinct quantum proofs for properties of finite groups” (FOCS 2000), one of the early papers on QMA, the class in which a single quantum state is handed to a verifier as a proof, and his 2005 paper on zero-knowledge against quantum attacks, posted on 3 November 2005. From 2002 to 2006 he held a Tier II Canada Research Chair in Quantum Computing.",
      ],
    },
    {
      heading: "Waterloo, IQC and leadership",
      paras: [
        "In 2006 Watrous moved to the University of Waterloo as Associate Professor, appointed jointly to the Institute for Quantum Computing and the David R. Cheriton School of Computer Science. He was promoted to Professor in 2012 and was a David R. Cheriton Faculty Fellow from 2009 to 2012. The Theory of Computing author note from 2009 lists him as an associate professor in the School of Computer Science and a member of IQC.",
        "The Waterloo years were his most productive. The research papers page on his website lists work with many students and postdocs on quantum interactive proofs, quantum games, channel discrimination, nonlocal games, entanglement and semidefinite programming. Among the co-authors on that list are Rahul Jain and Sarvagya Upadhyay, who were at Waterloo when QIP = PSPACE was proved, Gutoski on a general theory of quantum games (STOC 2007), Piani on entanglement and channel discrimination, Leung on capacities and multi-prover proofs, Aaronson on closed timelike curves, Jozsa and others on matchgate computations, and Thomas Vidick on the survey “Quantum Proofs”.",
        "He also taught. The book page on his site says The Theory of Quantum Information grew out of lecture notes for a course he taught at Waterloo, and the site keeps notes from an undergraduate theory-of-computing course (20 lectures, last taught in spring 2019) and an advanced graduate course on quantum information theory taught online in spring 2020. In 2016 the Faculty of Mathematics gave him its Award for Distinction in Teaching.",
        "In 2021 Watrous became Interim Executive Director of IQC, serving into 2022. IQC’s February 2026 announcement says that he then left for three years at IBM. His IQC profile lists him as Professor until 2021. He did not stop being a researcher during this period: his recent papers include work on the complexity of approximating quantum Nash equilibria (Quantum, 2022) and on one-turn quantum refereed games (Theory of Computing Systems, 2023).",
      ],
    },
    {
      heading: "IBM, the video course and the return to IQC",
      paras: [
        "From 2022 to 2025 Watrous was Technical Director for Quantum Education at IBM. The main output was a video course. IBM’s blog post of 21 May 2025, written by Olivia Lanes and Robert Davis, describes it as four courses of four lessons each, 16 lessons in total, with each lesson a video lecture of 30 to 90 minutes and a written companion containing equations, circuits and code. Development began in 2022, the first part launched in October 2022, and the series took nearly three years to finish. The four parts are Basics of Quantum Information, Fundamentals of Quantum Algorithms, General Formulation of Quantum Information, and Foundations of Quantum Error Correction. IBM reported more than 600,000 views, about 96,000 hours of watch time, and viewers in more than 50 countries at the time of the post; these are IBM’s own figures.",
        "In July 2025 Watrous posted the whole course to arXiv as one document, “Understanding Quantum Information and Computation: A Course on the Theory of Quantum Computing”. The preface, dated July 2025 and signed from Waterloo, says he wrote the material while serving as IBM’s Technical Director for Quantum Education, that it is roughly a one-semester course at advanced undergraduate or introductory graduate level, and that this version restores the original four-unit structure, with new typesetting, small changes and a bibliography. It is released under a CC BY-SA 4.0 licence.",
        "On 4 February 2026 IQC announced that it had appointed him Director of Education and Training. The role covers strategy for IQC’s interdisciplinary quantum information programmes across the Faculties of Science, Mathematics and Engineering. The announcement says he will oversee a new one-year master’s programme based on coursework, which is still in development, and lead the creation of new teaching material. In the same article he said: “We don’t yet have the quantum computers of our dreams, but progress has been impressive and the gap is closing.” He added that “there are many people out there who wish to learn, and ultimately to participate.”",
      ],
      table: {
        caption: "IBM course by Watrous, as described by IBM (21 May 2025) and the arXiv preface (July 2025)",
        head: ["Unit", "Title", "Lessons"],
        rows: [
          ["1", "Basics of Quantum Information", "4"],
          ["2", "Fundamentals of Quantum Algorithms", "4"],
          ["3", "General Formulation of Quantum Information", "4"],
          ["4", "Foundations of Quantum Error Correction", "4"],
          ["Total", "Videos of 30 to 90 minutes each, plus written companions", "16"],
        ],
      },
    },
    {
      heading: "What an interactive proof is",
      paras: [
        "Most of Watrous’s research is about one setting. A verifier has limited computing power: in complexity theory, a randomised machine that runs in time polynomial in the input length. A prover has unlimited power but may lie. The prover wants to convince the verifier that some statement is true, such as “this formula has no satisfying assignment” or “these two graphs are not the same graph drawn differently”. They exchange messages. At the end the verifier accepts or rejects.",
        "Two conditions define a good proof system. Completeness: if the statement is true, an honest prover can make the verifier accept with high probability. Soundness: if the statement is false, no prover, however clever, can make the verifier accept except with small probability. The set of problems that have such systems is the complexity class IP. The IQC news article on QIP = PSPACE recalls that IP was shown to equal PSPACE about twenty years before 2009. PSPACE is the class of problems solvable with memory that grows only polynomially, even if the running time is exponential. Deciding who wins a generalised board game from a given position is a typical PSPACE problem.",
        "Interaction is what makes this possible. A proof written down once, as in the class NP, is believed to be far weaker, because the verifier cannot ask follow-up questions. In an interactive proof the verifier can use private random choices and ask questions whose answers a lying prover cannot predict, which catches liars with some probability on every round.",
        "In a quantum interactive proof the verifier is a polynomial-time quantum computer, the prover is an unrestricted quantum machine, and the messages are quantum states. The class of problems with such systems is QIP. Since a quantum verifier can always choose to behave classically, everything in IP is in QIP, so PSPACE ⊆ QIP. The open question in 1999 was whether QIP was larger, and how many messages it needed. Watrous’s work over the next decade answered both.",
      ],
      worked: {
        title: "Worked example: driving down a cheater’s chance by repetition",
        steps: [
          "Suppose one run of a protocol catches a lying prover with probability at least 1/2, so a liar slips through with probability at most 1/2.",
          "Run it k times independently and accept only if every run accepts. A liar must slip through every run: probability at most (1/2)^k.",
          "k = 10 gives (1/2)^10 = 1/1024 ≈ 0.00098.",
          "k = 20 gives (1/2)^20 ≈ 9.5 × 10^-7, about one in a million.",
          "k = 30 gives (1/2)^30 ≈ 9.3 × 10^-10.",
          "An honest prover still passes every run, so completeness is unaffected. The catch in the quantum setting is that the k runs may not be independent: a cheating prover can entangle its answers across runs. Kitaev and Watrous proved that for three-message protocols with one-sided error this gives the prover no advantage.",
        ],
      },
    },
    {
      heading: "Constant rounds for PSPACE: the 1999 result",
      paras: [
        "The classical proof that PSPACE is in IP uses many rounds: the number of messages grows with the size of the input. If the verifier is only allowed a fixed number of messages, classical interactive proofs are believed to capture much less, roughly the second level of the polynomial-time hierarchy. That is why Watrous’s 1999 result was surprising. His arXiv abstract states that every PSPACE language has a quantum interactive proof with two rounds of communication and exponentially small one-sided error, and that this makes quantum proofs stronger than classical ones in the constant-round setting unless the hierarchy collapses to its second level.",
        "Why can quantum messages do this? A classical prover that sends a message commits to definite content. A quantum prover can send half of an entangled state and keep the other half. The verifier can then perform checks on its half that only make sense if the prover’s later message is consistent with all branches of a superposition at once. Very informally, one quantum round can test consistency across many classical rounds that would otherwise have to happen one after another. The prover cannot change its earlier message once it is sent, and quantum mechanics prevents it from keeping a copy that would let it answer differently on different branches.",
        "The result does not say that quantum computers can solve PSPACE problems. The power sits with the prover, who is unbounded. What the verifier gains is efficiency of checking: it needs far fewer exchanges to be convinced of a PSPACE statement than it would classically. This distinction between what a quantum computer can compute and what a quantum verifier can check runs through all of Watrous’s work.",
        "The arXiv version is titled with “2-round” and the 2003 journal version with “constant-round”. Kitaev and Watrous later wrote that their parallelisation theorem gives a simpler proof that PSPACE has three-message quantum interactive proofs. The precise number matters less than the principle: a fixed number of quantum messages is enough for problems that classically seem to need a long conversation.",
      ],
    },
    {
      heading: "Kitaev and Watrous: three messages, amplification and an exponential-time upper bound",
      paras: [
        "The 2000 paper with Alexei Kitaev proves three theorems about quantum interactive proofs.",
        "The first is parallelisation. Any quantum interactive proof with polynomially many rounds and two-sided bounded error can be converted into one with only three messages (prover, verifier, prover) and exponentially small one-sided error. In complexity notation, QIP = QIP(3). Nothing like this is known classically, where collapsing a long interaction to three messages is believed to lose power.",
        "The second is amplification. For three-message proofs with one-sided error, running many copies in parallel reduces the error exponentially, even when the prover entangles its answers across copies. The paper states that the prover gains no advantage at all from that entanglement. This matters because parallel repetition can fail in other settings, and a quantum prover has more ways to correlate its answers than a classical one.",
        "The third is an upper bound. The paper shows that every problem in QIP can be decided in deterministic exponential time: QIP ⊆ EXP. The method is semidefinite programming. The maximum probability with which any prover can make the verifier accept can be written as the optimum of a semidefinite program, an optimisation over positive semidefinite matrices with linear constraints. The matrices have dimension exponential in the number of qubits exchanged, and semidefinite programs can be solved in time polynomial in their size, so the whole decision takes exponential time. The paper notes a consequence: single-prover quantum proofs are weaker than classical proofs with several provers unless EXP = NEXP.",
        "The gap between this upper bound and the known lower bound, PSPACE ⊆ QIP ⊆ EXP, stood for nine years. Closing it meant solving those exponentially large semidefinite programs with only polynomial memory. The Kitaev–Watrous paper had already put the problem in the language that would solve it.",
      ],
      worked: {
        title: "Worked example: why the semidefinite programs are exponentially large",
        steps: [
          "A state of n qubits is described by a density matrix of size 2^n × 2^n.",
          "n = 10 gives a 1,024 × 1,024 matrix with 1,048,576 entries, about 16.8 MB if each entry is a complex number stored in 16 bytes.",
          "n = 20 gives 1,048,576 × 1,048,576, about 1.1 × 10^12 entries or 17.6 TB.",
          "n = 30 gives about 1.15 × 10^18 entries, about 1.8 × 10^7 TB.",
          "In a quantum interactive proof, n grows polynomially with the input length, so the matrices grow exponentially. Solving the program by writing every entry down takes exponential time and exponential memory: that is the QIP ⊆ EXP bound.",
          "QIP = PSPACE needed an algorithm that never stores the whole matrix and instead recomputes what it needs, using only polynomial memory.",
        ],
      },
    },
    {
      heading: "Semidefinite programming as a working tool",
      paras: [
        "Semidefinite programming became a signature of Watrous’s work well beyond interactive proofs. A semidefinite program asks for a positive semidefinite matrix that maximises a linear function subject to linear constraints. Quantum states are positive semidefinite matrices with trace one, and quantum channels can be represented by positive semidefinite matrices with linear constraints. Many natural questions in quantum information therefore become semidefinite programs.",
        "His 2009 paper “Semidefinite programs for completely bounded norms”, posted on 29 January 2009 and published in Theory of Computing, shows that the completely bounded trace norm and spectral norm of a map in finite dimensions can each be written as a semidefinite program. The completely bounded trace norm, often called the diamond norm, measures how well two quantum channels can be told apart when the tester may feed in one half of an entangled state and keep the other. The abstract notes that the formulation gives an efficient way to compute and certify these norms and gives new proofs of known facts. A follow-up, “Simpler semidefinite programs for completely bounded norms”, appeared in the Chicago Journal of Theoretical Computer Science in 2013.",
        "This matters in practice. The diamond norm is one of the standard ways to say how far a real gate or channel is from its ideal version, and his formulation turns computing it into a routine optimisation. The same mathematics runs through his later papers listed on his site: channel discrimination with and without entanglement (with Harrow, Hassidim and Leung in 2010; with Piani in 2009), the proof that detecting mixed-unitary channels is NP-hard (with Lee, 2020), and certifying optimality for convex channel optimisation problems (2021).",
        "His graduate notes from 2020 continue in this direction, with lectures on conic programming, min- and max-relative entropies, nonlocal games and a semidefinite program for the entangled bias of XOR games.",
      ],
      worked: {
        title: "Worked example: telling two quantum states apart",
        steps: [
          "The best probability of correctly identifying which of two equally likely pure states |ψ⟩ or |φ⟩ you were given is 1/2 + D/2, where D is their trace distance. For pure states D = √(1 − |⟨ψ|φ⟩|²). This optimum can itself be written as a small semidefinite program.",
          "Take |0⟩ and |+⟩ = (|0⟩ + |1⟩)/√2. Their overlap is ⟨0|+⟩ = 1/√2 ≈ 0.7071, so |⟨0|+⟩|² = 0.5.",
          "D = √(1 − 0.5) = √0.5 ≈ 0.7071.",
          "Best success probability = 0.5 + 0.7071/2 ≈ 0.854. No measurement does better.",
          "Now take |0⟩ and cos(π/8)|0⟩ + sin(π/8)|1⟩. Then D = sin(π/8) ≈ 0.3827, and the best success probability falls to about 0.691.",
          "For channels, the analogous quantity is the completely bounded trace norm. Watrous showed it too can be computed by a semidefinite program, even though the optimal test may need an entangled probe.",
        ],
      },
    },
    {
      heading: "QIP = PSPACE: how the 2009 proof came together",
      paras: [
        "The gap between PSPACE and EXP closed in two steps in 2009. On 8 May, Rahul Jain, Sarvagya Upadhyay and Watrous posted “Two-message quantum interactive proofs are in PSPACE”, presented at FOCS 2009. It handled the special case QIP(2), with one message from verifier to prover and one back. The key tool was a parallel algorithm, based on the multiplicative weights update method, that approximately solves a particular class of semidefinite programs.",
        "On 27 July 2009 Jain, Zhengfeng Ji, Upadhyay and Watrous posted “QIP = PSPACE”. The abstract says they prove QIP ⊆ PSPACE using a parallelised form of the matrix multiplicative weights update method, applied to a class of semidefinite programs that captures the power of quantum interactive proofs. Because PSPACE ⊆ QIP already followed from IP = PSPACE, the two classes are equal. A preliminary version appeared at STOC 2010 and the full paper in the Journal of the ACM in 2011.",
        "IQC announced the result on 19 August 2009 and called it the answer to a decade-old open problem. At the time Upadhyay and Watrous were at the Cheriton School of Computer Science and IQC, Jain was at the National University of Singapore after time at Waterloo, and Ji was at the Perimeter Institute. Watrous told IQC that quantum information “actually doesn’t have any effect at all on the class of problems they define”. He framed the result less as a limit on quantum computing than as a sign of how strong PSPACE and interactive verification already are, saying that the class “completely subsumes the power of quantum computing.”",
        "Why does a parallel algorithm give a space bound? A parallel algorithm uses many processors for few steps. If it needs only polynomially many steps, even with exponentially many processors on an exponentially large input, a single machine can simulate it with polynomial memory by recomputing any value it needs instead of storing it. The semidefinite programs from Kitaev and Watrous are exponentially large but highly structured. The 2009 papers showed they can be solved to the needed accuracy by such a shallow parallel procedure, which places the whole problem in PSPACE.",
      ],
      table: {
        caption: "The road to QIP = PSPACE (dates from arXiv pages, the papers, Watrous’s publication list and IQC news)",
        head: ["Date", "Result", "Authors"],
        rows: [
          ["Jan 1999", "PSPACE has quantum interactive proofs with a constant number of rounds", "Watrous"],
          ["2000 (STOC)", "QIP = QIP(3); parallel repetition for 3-message one-sided proofs; QIP ⊆ EXP", "Kitaev, Watrous"],
          ["May 2009", "QIP(2) ⊆ PSPACE", "Jain, Upadhyay, Watrous"],
          ["Jul 2009", "QIP ⊆ PSPACE, hence QIP = PSPACE", "Jain, Ji, Upadhyay, Watrous"],
          ["2011", "Journal version in the Journal of the ACM", "Jain, Ji, Upadhyay, Watrous"],
        ],
      },
    },
    {
      heading: "Matrix multiplicative weights in plain terms",
      paras: [
        "The multiplicative weights method is a simple rule for learning from repeated losses. Keep a weight for each option. After each round, shrink the weight of every option in proportion to how badly it did. Always play options with probability proportional to their weights. Bad options fade quickly, and the method provably does almost as well as the best single option in hindsight.",
        "The matrix version replaces the list of weights with a density matrix. Instead of multiplying weights by factors, one adds up loss matrices and takes a matrix exponential, then normalises the result to trace one. When all the loss matrices are diagonal, this reduces exactly to the ordinary method. When they are not, the same rule works on quantum states, which is why it suits semidefinite programs over density matrices.",
        "In the QIP proof, the semidefinite program asks for the best strategy of a prover, and the method is used as a game between candidate prover strategies and the verifier’s constraints. Each round needs a matrix exponential and a few matrix products. The crucial point for complexity is that the number of rounds is polynomial in the input length and each round can be done by a shallow parallel circuit. That is what turns the Kitaev–Watrous exponential-time algorithm into a polynomial-space one.",
        "The idea spread. Jain and Watrous had already used parallel approximation for non-interactive zero-sum quantum games (CCC 2009). The same family of techniques is widely used for approximately solving semidefinite programs in both quantum information and classical algorithms.",
      ],
      worked: {
        title: "Worked example: one step of multiplicative weights on two options",
        steps: [
          "Two options, A and B. Learning rate η = 0.5. Cumulative losses so far: A has 2, B has 1.",
          "Exponential weights: w_A = e^(−0.5 × 2) = e^(−1) ≈ 0.3679; w_B = e^(−0.5 × 1) = e^(−0.5) ≈ 0.6065.",
          "Normalise: total ≈ 0.9744. Probabilities p_A ≈ 0.3679 / 0.9744 ≈ 0.378 and p_B ≈ 0.622.",
          "Matrix form: put the losses on the diagonal of a 2 × 2 matrix L = diag(2, 1). The density matrix ρ = exp(−ηL) / Tr exp(−ηL) is diag(0.378, 0.622), the same numbers.",
          "If L has off-diagonal entries, exp(−ηL) is no longer diagonal and ρ becomes a genuinely quantum state. That is the version used in the QIP = PSPACE proof.",
        ],
      },
    },
    {
      heading: "Zero-knowledge against quantum attacks",
      paras: [
        "A zero-knowledge proof convinces a verifier that a statement is true while revealing nothing else. The standard definition says that whatever a verifier sees in the interaction, it could have produced alone with a simulator. Classical simulators rely on rewinding: run the verifier, and if a guess turns out inconsistent, reset the verifier to an earlier state and try again.",
        "Watrous’s paper “Zero-knowledge against quantum attacks”, posted on 3 November 2005, explains why this fails against a quantum verifier. A quantum state cannot be copied, so the simulator cannot save the verifier’s state to restore it later. And measurement is irreversible: checking whether a simulation attempt succeeded is itself a measurement that may disturb the state. Before this paper, the abstract notes, non-trivial proof systems were known to be quantum-secure zero-knowledge only in restricted models such as the honest-verifier and common-reference-string settings.",
        "The paper builds a quantum simulator that does not rewind in the classical sense. It applies a fixed sequence of unitary operations and measurements. For the graph isomorphism protocol, it shows that the starting state is an eigenvector of a certain operator with eigenvalue 1/2, whatever auxiliary state the verifier holds. Using a lemma from earlier work on error reduction for QMA, the simulator can then repeat a reflection step that moves probability toward the successful branch without ever copying the state. The output of the simulation exactly matches the real interaction.",
        "From this the paper concludes that the graph isomorphism protocol is zero-knowledge against polynomial-time quantum verifiers, that the same argument adapts to similar three-message statistical protocols such as quadratic residuosity, and that honest-verifier and general quantum statistical zero-knowledge coincide (QSZK = QSZK_HV). It also sketches how the graph 3-colouring protocol, and hence every NP problem, has zero-knowledge proofs secure against quantum verifiers, provided quantum computationally concealing commitment schemes exist. The abstract describes this as the first demonstration that “true zero-knowledge is indeed possible” with quantum information and computation.",
      ],
      worked: {
        title: "Worked example: how many rounds a 3-colouring proof needs",
        steps: [
          "In the 3-colouring protocol the prover commits to a randomly relabelled colouring; the verifier picks one edge and checks its two endpoints have different colours.",
          "If the graph has no valid 3-colouring, at least one edge of every colouring is bad. With m edges, a cheating prover escapes one round with probability at most 1 − 1/m.",
          "For m = 10 edges: escape probability per round ≤ 0.9. After k rounds, ≤ 0.9^k.",
          "To push this below 1%, solve 0.9^k ≤ 0.01: k ≥ ln(0.01) / ln(0.9) ≈ 43.7, so 44 rounds. Check: 0.9^44 ≈ 0.0097.",
          "For m = 100 edges the same target needs 459 rounds, since 0.99^459 ≈ 0.0099.",
          "Watrous’s simulator has a success probability per attempt of roughly 1/m in this protocol, and the quantum amplification step boosts it close to 1 without rewinding.",
        ],
      },
    },
    {
      heading: "The Theory of Quantum Information",
      paras: [
        "Cambridge University Press published The Theory of Quantum Information in 2018 (hardback ISBN 978-1-107-18056-7); Watrous’s site dates it to April 2018 and offers the complete text free for personal use, with errata. The preface describes it as a mathematical treatment built on precise definitions, theorems and proofs, aimed at graduate students and researchers who already have some exposure to quantum information. It also says what the book leaves out: quantum error correction, quantum algorithms, cryptography, fault tolerance, the Schrödinger equation and the challenges of building hardware.",
        "The book is known for its conventions. It does not use Dirac notation, writing states as operators on named registers instead, and some names and symbols differ from common usage; the preface calls the differences mostly cosmetic. Exercises appear in chapters 2 to 8, some easy and some very hard, several taken from research papers. The preface ends by thanking family members “for reasons that have nothing to do with quantum information.”",
        "The book teaches what his research uses: positive semidefinite operators, channels as completely positive maps, distances between states and channels, and semidefinite programs. Chapter 3 on distances and discrimination is where the material of the previous sections appears in textbook form, and chapter 8 covers channel capacities, including non-additivity and super-activation.",
        "His other books sit at different levels. The 2025 course written for IBM is introductory and computational. The 2016 survey “Quantum Proofs”, written with Thomas Vidick for Foundations and Trends in Theoretical Computer Science, covers QMA, QIP, quantum statistical zero-knowledge and multi-prover quantum proofs for researchers in complexity theory.",
      ],
      table: {
        caption: "Chapters of The Theory of Quantum Information (Cambridge University Press, 2018), from the publisher’s front matter",
        head: ["Chapter", "Title"],
        rows: [
          ["1", "Mathematical Preliminaries"],
          ["2", "Basic Notions of Quantum Information"],
          ["3", "Similarity and Distance Among States and Channels"],
          ["4", "Unital Channels and Majorization"],
          ["5", "Quantum Entropy and Source Coding"],
          ["6", "Bipartite Entanglement"],
          ["7", "Permutation Invariance and Unitarily Invariant Measures"],
          ["8", "Quantum Channel Capacities"],
        ],
      },
    },
    {
      heading: "Limits of the results and what came after",
      paras: [
        "QIP = PSPACE is an equality between classes of checkable problems. It says nothing direct about which problems a quantum computer can solve on its own. That question concerns BQP, which is contained in PSPACE, but whose exact place relative to classical classes such as P and NP remains open. Reading QIP = PSPACE as “quantum computers can solve PSPACE” confuses the prover with the verifier.",
        "The result also covers only a single prover. When two or more provers share entanglement and cannot talk to each other, the picture changes sharply, and the Vidick–Watrous survey of 2016 treats this multi-prover class, QMIP*, as a separate and harder topic. Watrous worked on it himself, for example with Leung and Toner on coherent state exchange in multi-prover quantum interactive proofs (2013).",
        "Zero-knowledge against quantum attacks also has limits. The 2005 paper proves full zero-knowledge for graph isomorphism and similar statistical protocols, but the NP result depends on quantum-secure commitment schemes, which the paper assumes rather than proves, and gives the NP case as a sketch. Later work extended the reach of quantum zero-knowledge. With Broadbent, Ji and Song, Watrous showed zero-knowledge proof systems for QMA, first at FOCS 2016 and in SIAM Journal on Computing in 2020.",
        "His later papers pursue the same themes with new objects: quantum refereed games and the complexity of approximating quantum Nash equilibria, the mixed-unitary rank of channels, optimal attacks on Wiesner’s quantum money, and extended nonlocal games. Since 2022 much of his work has gone into teaching material for a much larger audience, first at IBM and from 2026 at IQC.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Constant-round quantum interactive proofs for PSPACE",
      year: "1999",
      description:
        "Showed that every PSPACE problem has a quantum interactive proof with a constant number of rounds and exponentially small one-sided error. Classically, constant-round proofs are believed to be much weaker, so this means quantum messages beat classical ones in this setting unless the polynomial-time hierarchy collapses to its second level. It established quantum interactive proofs as a field with its own phenomena.",
    },
    {
      title: "Parallelisation, amplification and QIP ⊆ EXP (with Alexei Kitaev)",
      year: "2000",
      description:
        "Proved that any quantum interactive proof can be compressed to three messages with exponentially small one-sided error, that parallel repetition reduces error for such proofs even against an entangling prover, and that QIP is contained in deterministic exponential time. The exponential-time bound came from expressing the prover’s optimal success probability as a semidefinite program, the formulation later used to prove QIP = PSPACE.",
    },
    {
      title: "Zero-knowledge against quantum attacks",
      year: "2005",
      description:
        "Showed that classical rewinding cannot be used against quantum verifiers, then built a quantum simulator that avoids it. Proved that the graph isomorphism protocol and similar protocols are zero-knowledge against polynomial-time quantum verifiers, that honest-verifier and general quantum statistical zero-knowledge coincide, and, assuming quantum-secure commitments, sketched zero-knowledge proofs for all of NP against quantum attackers.",
    },
    {
      title: "Semidefinite programs for completely bounded norms",
      year: "2009",
      description:
        "Expressed the completely bounded trace norm (the diamond norm) and the completely bounded spectral norm of finite-dimensional maps as semidefinite programs. This made it efficient to compute and certify the standard distance between quantum channels, the quantity behind claims that a gate or channel is close to ideal, and gave new proofs of known properties of these norms.",
    },
    {
      title: "QIP = PSPACE (with Jain, Ji and Upadhyay)",
      year: "2009",
      description:
        "Proved that quantum interactive proofs with one prover recognise exactly the PSPACE problems, closing the gap between PSPACE and EXP left in 2000. The proof solves the relevant semidefinite programs with a parallel form of the matrix multiplicative weights method, which can be run in polynomial space. A two-message special case with Jain and Upadhyay came first, in May 2009.",
    },
    {
      title: "Textbook and open course material",
      year: "2018–2025",
      description:
        "Wrote The Theory of Quantum Information (Cambridge University Press, 2018), a proof-based graduate text built on registers, channels and semidefinite programming, and, at IBM, the 16-lesson video course “Understanding Quantum Information and Computation”, released free on IBM Quantum Learning and YouTube and as a single document on arXiv in July 2025 under a CC BY-SA licence.",
    },
  ],
  honors: [
    { year: "2002–2006", name: "Tier II Canada Research Chair in Quantum Computing" },
    { year: "2009–2012", name: "David R. Cheriton Faculty Fellow, University of Waterloo" },
    { year: "2016", name: "University of Waterloo Faculty of Mathematics Award for Distinction in Teaching" },
  ],
  publications: [
    { title: "PSPACE has 2-round quantum interactive proof systems (journal version: PSPACE has constant-round quantum interactive proof systems, Theoretical Computer Science, 2003)", year: "1999", venue: "arXiv cs/9901015", url: "https://arxiv.org/abs/cs/9901015" },
    { title: "Parallelization, amplification, and exponential time simulation of quantum interactive proof systems (with A. Kitaev)", year: "2000", venue: "STOC 2000", url: "https://jhwatrous.github.io/KitaevWatrous2000.pdf" },
    { title: "Zero-knowledge against quantum attacks", year: "2009", venue: "SIAM Journal on Computing (preliminary version STOC 2006)", url: "https://www.arxiv.org/abs/quant-ph/0511020" },
    { title: "Semidefinite programs for completely bounded norms", year: "2009", venue: "Theory of Computing", url: "https://www.arxiv.org/abs/0901.4709" },
    { title: "QIP = PSPACE (with R. Jain, Z. Ji and S. Upadhyay)", year: "2011", venue: "Journal of the ACM (preliminary version STOC 2010)", url: "https://arxiv.org/abs/0907.4737v1" },
    { title: "Quantum Proofs (with T. Vidick)", year: "2016", venue: "Foundations and Trends in Theoretical Computer Science", url: "https://arxiv.org/abs/1610.01664v1" },
    { title: "The Theory of Quantum Information", year: "2018", venue: "Cambridge University Press", url: "https://assets.cambridge.org/97811071/80567/frontmatter/9781107180567_frontmatter.pdf" },
    { title: "Understanding Quantum Information and Computation", year: "2025", venue: "arXiv 2507.11536", url: "https://arxiv.org/pdf/2507.11536" },
  ],
  legacy: [
    "Watrous helped turn quantum interactive proofs from a definition into a subject with sharp answers. The sequence of results he took part in, constant rounds for PSPACE in 1999, three messages and an exponential-time bound in 2000, and QIP = PSPACE in 2009, is a complete story by the standards of complexity theory: a natural class defined, its surprising features found, and its exact power determined.",
    "He made semidefinite programming a standard working tool in quantum information. The Kitaev–Watrous formulation of a prover’s optimal strategy, the semidefinite programs for the diamond norm, and the parallel solvers in the QIP proof are now routine techniques for analysing channels, games and verification protocols, and his graduate text teaches the subject in that language.",
    "His 2005 zero-knowledge paper showed that quantum adversaries break a standard proof technique, rewinding, and gave a quantum replacement. It made a general point for cryptography in a quantum world: protocols cannot simply be assumed secure against quantum attackers because they are secure classically, and the proof method itself has to be checked.",
    "Through his Waterloo teaching, his textbook, and the free IBM course with its reported hundreds of thousands of views, he has also shaped how many people learn the subject. His 2026 role at IQC, overseeing a new course-based master’s programme, continues that work.",
  ],
  misconceptions: [
    {
      myth: "QIP = PSPACE means quantum computers can solve PSPACE problems.",
      fact: "The result is about verification. An all-powerful prover does the hard work, and the polynomial-time quantum verifier only checks it. What a quantum computer can solve alone is the class BQP, whose relation to P and NP is still open.",
    },
    {
      myth: "Classical zero-knowledge proofs automatically stay zero-knowledge against quantum adversaries.",
      fact: "Their security proofs used rewinding, which fails for quantum verifiers because states cannot be copied and measurements cannot be undone. Watrous’s 2005 paper had to build a new quantum simulation technique to prove security.",
    },
    {
      myth: "The Theory of Quantum Information is a beginner’s introduction to quantum computing.",
      fact: "Its preface says it is for graduate students and researchers with some prior exposure, and that it leaves out quantum algorithms, error correction, cryptography and hardware. The 2025 IBM course is his introductory text.",
    },
    {
      myth: "Watrous moved from theory to building quantum hardware at IBM.",
      fact: "His IBM title was Technical Director for Quantum Education, and the main output was a 16-lesson course on the theory of quantum computing. His research has always been theoretical.",
    },
  ],
  faq: [
    {
      q: "What is John Watrous best known for?",
      a: "For his work on quantum interactive proofs. In 1999 he showed that PSPACE problems have quantum interactive proofs with a constant number of rounds; in 2000, with Alexei Kitaev, that every quantum interactive proof can be reduced to three messages and solved in exponential time; and in 2009, with Rahul Jain, Zhengfeng Ji and Sarvagya Upadhyay, that QIP = PSPACE. He is also known for the 2005 paper on zero-knowledge against quantum attacks and for his textbook The Theory of Quantum Information.",
    },
    {
      q: "What does QIP = PSPACE mean in plain words?",
      a: "Imagine a weak quantum checker talking to an all-powerful but untrustworthy expert who can send quantum messages. QIP is the set of problems where the checker can be reliably convinced of the right answer. PSPACE is the set of problems solvable with a modest amount of memory but possibly enormous time. The theorem says the two sets are the same. Quantum messages do not let the checker verify anything beyond PSPACE, which classical interaction already reaches. As Watrous told IQC in 2009, quantum information turns out to have no effect at all on the class these proofs define.",
    },
    {
      q: "If quantum messages don’t enlarge QIP, why do they matter?",
      a: "They change the cost of checking. Classical interactive proofs for PSPACE need many rounds of messages, and with a constant number of rounds classical proofs are believed to be much weaker. Quantum proofs reach all of PSPACE with only three messages, as Kitaev and Watrous showed. So quantum interaction does not enlarge the set of checkable problems, but it shrinks the conversation needed to check them.",
    },
    {
      q: "Where did Watrous study and work?",
      a: "According to his IQC profile, he took a BS in Computer Science and Mathematics at Stony Brook in 1992, then an MS (1995) and PhD (1998) in Computer Science at the University of Wisconsin–Madison, where Eric Bach supervised him. After a postdoctoral year at the Université de Montréal he taught at the University of Calgary (1999–2006) and the University of Waterloo (2006–2021), served as IQC’s Interim Executive Director, worked at IBM from 2022 to 2025, and returned to IQC in 2026 as Director of Education and Training.",
    },
    {
      q: "What did he do at IBM?",
      a: "He was Technical Director for Quantum Education from 2022 to 2025. His main project was a free course on the theory of quantum computing: four parts of four lessons each, with video lectures of 30 to 90 minutes and written companions, hosted on IBM Quantum Learning and the Qiskit YouTube channel. IBM reported more than 600,000 views by May 2025. In July 2025 he posted the full text on arXiv as “Understanding Quantum Information and Computation”.",
    },
    {
      q: "Who is The Theory of Quantum Information written for?",
      a: "The preface says it is for graduate students and researchers who already know some quantum information and computation. It is proof-based, avoids Dirac notation, and treats states, channels, measurements, entropy, entanglement and channel capacities with full mathematical rigour. It deliberately leaves out algorithms, error correction, cryptography and hardware. Cambridge University Press published it in 2018, and Watrous keeps a free copy for personal use on his website.",
    },
    {
      q: "What is a semidefinite program and why did Watrous use them so much?",
      a: "A semidefinite program is an optimisation problem whose variable is a positive semidefinite matrix, with a linear objective and linear constraints. Quantum states and channels are naturally described by such matrices, so questions like “what is the best a cheating prover can do?” or “how well can these two channels be told apart?” become semidefinite programs. Watrous used this to bound QIP, to compute the diamond norm, and, with co-authors, to prove QIP = PSPACE.",
    },
    {
      q: "What is the rewinding problem in quantum zero-knowledge?",
      a: "Classical zero-knowledge proofs are shown secure by a simulator that runs the verifier, and when an attempt fails, resets the verifier to an earlier state and tries again. Against a quantum verifier this breaks, because the simulator cannot copy the verifier’s quantum state to restore it, and checking whether an attempt worked is a measurement that can disturb it. Watrous’s 2005 paper replaced rewinding with a sequence of unitaries and measurements that amplifies the success probability without copying anything.",
    },
    {
      q: "Which awards has he received?",
      a: "The sources we opened list a Tier II Canada Research Chair in Quantum Computing (2002–2006), a David R. Cheriton Faculty Fellowship at Waterloo (2009–2012) and the University of Waterloo Faculty of Mathematics Award for Distinction in Teaching (2016). We have not listed other honours because we did not find them on a page we opened.",
    },
    {
      q: "What is his role at IQC from 2026?",
      a: "IQC announced on 4 February 2026 that he is its Director of Education and Training. He leads strategy for IQC’s interdisciplinary quantum information programmes with the Faculties of Science, Mathematics and Engineering, oversees a new one-year master’s programme based on coursework that is in development, and leads the creation of new educational content.",
    },
  ],
  famousQuote: {
    text: "We don't yet have the quantum computers of our dreams, but progress has been impressive and the gap is closing.",
    source: "Quoted in IQC news on his appointment as Director of Education and Training, 4 February 2026",
  },
  related: [
    { label: "Quantum complexity theory", href: "/learn/quantum-complexity-theory" },
    { label: "QMA", href: "/dictionary/qma" },
    { label: "BQP", href: "/dictionary/bqp" },
    { label: "Quantum semidefinite programming", href: "/algorithms/quantum-semidefinite-programming" },
    { label: "Quantum channel", href: "/dictionary/quantum-channel" },
    { label: "Trace distance", href: "/dictionary/trace-distance" },
    { label: "Density matrices and mixed states", href: "/learn/density-matrices-mixed-states" },
    { label: "No-cloning theorem", href: "/learn/no-cloning-theorem" },
    { label: "IBM Quantum", href: "/companies/ibm" },
  ],
  relatedPeople: ["alexei-kitaev", "thomas-vidick", "scott-aaronson", "aram-harrow", "richard-jozsa", "umesh-vazirani"],
  reviewed: "December 2026",
  sources: [
    {
      title: "John Watrous, Director, Education and Training (IQC profile, University of Waterloo)",
      url: "https://uwaterloo.ca/institute-for-quantum-computing/profiles/john-watrous",
      note: "Degrees and years (BS Stony Brook 1992, MS 1995 and PhD 1998 Wisconsin–Madison), every position with dates from the Montréal postdoc to the 2026 IQC role and the IBM post, and the three honours listed.",
    },
    {
      title: "IQC appoints Dr. John Watrous to new director role (IQC news, 4 February 2026)",
      url: "https://uwaterloo.ca/institute-for-quantum-computing/news/iqc-appoints-dr-john-watrous-new-director-role-set-expand",
      note: "Appointment as Director of Education and Training, scope of the role and the planned one-year master’s programme, interim executive director in 2021, three years at IBM; source of both quotes from him.",
    },
    {
      title: "QIP = PSPACE (IQC news, 19 August 2009)",
      url: "https://uwaterloo.ca/institute-for-quantum-computing/news/qip-pspace",
      note: "Announcement of the result, authors’ affiliations in 2009, description of the method, the statement about PSPACE = QPSPACE a decade earlier, and Watrous’s quoted remarks on what the result means.",
    },
    {
      title: "QIP = PSPACE, Jain, Ji, Upadhyay and Watrous (arXiv 0907.4737)",
      url: "https://arxiv.org/abs/0907.4737v1",
      note: "Authors, submission date 27 July 2009 and abstract: parallel matrix multiplicative weights applied to semidefinite programs capturing QIP.",
    },
    {
      title: "Books and courses (John Watrous’s website)",
      url: "https://jhwatrous.github.io/books-and-courses.html",
      note: "Publication month of The Theory of Quantum Information (April 2018), its origin in Waterloo lecture notes, the IBM course structure, and the theory-of-computing and graduate quantum information course notes with dates.",
    },
    {
      title: "Research papers (John Watrous’s website)",
      url: "https://jhwatrous.github.io/research-papers.html",
      note: "Venues and years of his papers, including the 1995 cellular automata paper, space-bounded complexity, STOC 2006 and STOC 2010 preliminary versions, the JACM 2011 version of QIP = PSPACE, FOCS 2009 QIP(2) paper, and later co-authored work.",
    },
    {
      title: "About the Author: John Watrous (Theory of Computing, vol. 5, 2009)",
      url: "https://toc.cs.uchicago.edu/articles/v005a011/about.html",
      note: "PhD from Wisconsin–Madison in 1998 under Eric Bach; associate professor at Waterloo and IQC member at the time.",
    },
    {
      title: "PSPACE has 2-round quantum interactive proof systems (arXiv cs/9901015)",
      url: "https://arxiv.org/abs/cs/9901015",
      note: "Submission date 27 January 1999 and abstract: two-round quantum proofs for PSPACE with exponentially small one-sided error, and the consequence for constant-round proofs unless the hierarchy collapses.",
    },
    {
      title: "Parallelization, amplification, and exponential time simulation of quantum interactive proof systems (Kitaev and Watrous, STOC 2000, author PDF)",
      url: "https://jhwatrous.github.io/KitaevWatrous2000.pdf",
      note: "Affiliations (Microsoft Research; University of Calgary), the three-message parallelisation, parallel repetition with entangling provers, QIP ⊆ EXP via semidefinite programming, and the EXP = NEXP remark.",
    },
    {
      title: "Zero-knowledge against quantum attacks (arXiv quant-ph/0511020)",
      url: "https://www.arxiv.org/abs/quant-ph/0511020",
      note: "Abstract page and full text: submission date 3 November 2005, why rewinding fails, the eigenvector-based simulation, graph isomorphism and 3-colouring results, QSZK = QSZK_HV, and the quoted phrase from the abstract.",
    },
    {
      title: "Semidefinite programs for completely bounded norms (arXiv 0901.4709)",
      url: "https://www.arxiv.org/abs/0901.4709",
      note: "Submission date 29 January 2009 and abstract: completely bounded trace and spectral norms expressed as semidefinite programs.",
    },
    {
      title: "Quantum Proofs, Vidick and Watrous (arXiv 1610.01664)",
      url: "https://arxiv.org/abs/1610.01664v1",
      note: "Submission date 5 October 2016 and scope of the survey: QMA, QIP, QSZK and QMIP*.",
    },
    {
      title: "The Theory of Quantum Information, front matter (Cambridge University Press)",
      url: "https://assets.cambridge.org/97811071/80567/frontmatter/9781107180567_frontmatter.pdf",
      note: "Year of publication, ISBN, table of contents, intended audience, omitted topics, notation choices and the quoted line from the preface acknowledgements.",
    },
    {
      title: "Understanding Quantum Information and Computation (IBM Quantum blog, 21 May 2025)",
      url: "https://www.ibm.com/quantum/blog/understanding-quantum-information-and-computation",
      note: "Watrous as IBM’s technical director for education; four courses of four lessons, lesson lengths, launch in October 2022, and IBM’s reported view figures.",
    },
    {
      title: "Understanding Quantum Information and Computation (arXiv 2507.11536)",
      url: "https://arxiv.org/pdf/2507.11536",
      note: "Preface dated July 2025: written while Technical Director for Quantum Education at IBM 2022–2025, 16 lessons in four units, intended level, changes from the IBM version and licence.",
    },
  ],
};
