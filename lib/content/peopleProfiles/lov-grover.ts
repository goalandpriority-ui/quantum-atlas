import type { Person } from "../people";

export const person: Person = {
  slug: "lov-grover",
  name: "Lov K. Grover",
  nationality: "Not stated in the sources we checked",
  field: "Electrical engineering and quantum algorithms",
  affiliations: [
    "Bell Labs, Murray Hill, New Jersey (Member of Technical Staff from 1984; Distinguished Member of Technical Staff from 2002; retired 2008)",
    "Cornell University, School of Electrical Engineering (Visiting Professor, 1987–1994)",
    "Independent researcher since 2008",
  ],
  era: "algorithms",
  shortBio:
    "Bell Labs engineer who in 1996 found the quantum search algorithm: it finds one marked item among N in about √N queries, and no quantum method can do better.",
  whyTheyMatter:
    "Lov Grover showed that a quantum computer can speed up a task that has no structure at all: finding the one input that a black-box test accepts. A classical machine needs about N/2 tries on average; Grover’s method needs about (π/4)√N. Within about eighteen months other researchers proved that no quantum algorithm can do better, so its query count is provably optimal. Its core move, flip the sign of the good answers and then reflect every amplitude about the average, became amplitude amplification, a building block inside counting, estimation and many other quantum algorithms. Grover-style key search on AES also defines the reference levels in NIST’s post-quantum security categories.",
  life: [
    { year: "1981", event: "Graduates with a BTech in Electrical Engineering from the Indian Institute of Technology Delhi." },
    { year: "1984", event: "Completes a PhD in Electrical Engineering at Stanford University, after master’s degrees in Electrical Engineering from Caltech and in Physics from Stanford." },
    { year: "1984", event: "Joins Bell Labs as a Member of Technical Staff in computer-aided design (CAD)." },
    { year: "1984–1987", event: "Designs and implements a VLSI CAD system based on simulated annealing, used to produce several thousand AT&T commercial chips." },
    { year: "1987–1994", event: "Serves as a Visiting Professor in the School of Electrical Engineering at Cornell University." },
    { year: "1994", event: "Returns to the Bell Labs CAD group." },
    { year: "1995", event: "Begins investigating quantum algorithms, by his own later account; his 1996 paper thanks Peter Shor for introducing him to quantum computing." },
    { year: "1996", event: "Posts “A fast quantum mechanical algorithm for database search” on arXiv on 31 May; it appears in the STOC 1996 proceedings (Philadelphia, pages 212–219)." },
    { year: "1997", event: "Posts “Quantum mechanics helps in searching for a needle in a haystack” on arXiv on 13 June; it is published in Physical Review Letters, volume 79." },
    { year: "1998", event: "Moves from CAD to Physics Research at Bell Labs, where he works until 2008." },
    { year: "2000", event: "Presents a preliminary version of “From Schrödinger’s Equation to the Quantum Search Algorithm” at the Winter Institute on the Foundations of Quantum Theory in Calcutta in January; the paper is posted on arXiv on 22 September 2001." },
    { year: "2002", event: "Is promoted to Distinguished Member of Technical Staff at Bell Labs." },
    { year: "2005", event: "Posts “A different kind of quantum search” on 28 March, replacing the sign flips of his algorithm with π/3 phase shifts to obtain a search with a fixed point; published in Physical Review Letters, volume 95." },
    { year: "2008", event: "Retires from Bell Labs and continues as an independent researcher." },
    { year: "2021", event: "Receives the IIT Delhi Distinguished Alumni Award, which recognises his contributions in teaching and research." },
  ],
  story: [
    {
      heading: "What the public record says, and what it does not",
      paras: [
        "Grover’s algorithm is widely taught, but the published record of the man behind it is short. This profile uses two biographical pages that we opened: the citation for his 2021 Distinguished Alumni Award from IIT Delhi, and the speaker biography for a virtual seminar he gave at Columbia University’s Data Science Institute. Both describe the same career: an engineering degree in India, graduate study at Caltech and Stanford, Bell Labs from 1984 to 2008 with a period as a visiting professor at Cornell from 1987 to 1994, and independent research after 2008. Everything else comes from papers we opened.",
        "None of the pages we opened gives a year or place of birth, and none states a nationality or citizenship, so we have left these out rather than guess from where he studied or worked. The only prize listed is the IIT Delhi award itself; his 2002 promotion to Distinguished Member of Technical Staff appears in the timeline as a career step.",
        "The ideas are better documented. Grover wrote clearly about how his algorithm works and where it came from, and the papers that followed it are open on arXiv. So most of this profile explains the search algorithm: the problem, the two reflections at its heart, the geometry behind √N, the proofs that √N cannot be beaten, the variants, small experiments, and what it means for cryptography in 2026.",
      ],
    },
    {
      heading: "An engineer’s training: IIT Delhi, Caltech, Stanford and chip design",
      paras: [
        "Grover’s formal training was in electrical engineering, with physics alongside. IIT Delhi records a BTech in Electrical Engineering in 1981. Both biographies then list two master’s degrees, one in Electrical Engineering from Caltech and one in Physics from Stanford, followed by a PhD in Electrical Engineering from Stanford in 1984. Neither page gives the title of his thesis or the name of his adviser, so we do not.",
        "He joined Bell Labs in 1984 as a Member of Technical Staff, working at first on computer-aided design. Between 1984 and 1987 he designed and implemented a VLSI CAD system based on simulated annealing; the biographies say it was used to produce several thousand AT&T commercial chips. Simulated annealing is itself a search method: to lay out a chip it proposes random changes, always accepts improvements, and sometimes accepts a worse layout with a probability that shrinks as an artificial temperature is lowered, so the search can escape local traps.",
        "Grover’s own account, given below, shows that his route to quantum search went through physics, a discretised Schrödinger equation, rather than through computer science. But the question he answered, how quickly you can find a needle when nothing about the haystack helps, is an engineer’s question about search.",
        "From 1987 to 1994 he was a Visiting Professor in Cornell University’s School of Electrical Engineering. In 1994 he returned to the Bell Labs CAD group. Within about a year he had turned to quantum algorithms. The backdrop was Peter Shor’s results on factoring and discrete logarithms: Bennett, Bernstein, Brassard and Vazirani open their 1997 paper by asking whether those results meant quantum computers could solve all of NP.",
      ],
    },
    {
      heading: "1995–1997: from first steps to a published algorithm",
      paras: [
        "In “From Schrödinger’s Equation to the Quantum Search Algorithm”, Grover writes that he started investigating quantum algorithms in 1995. The acknowledgements of his first search paper are more specific about who helped: he thanks Peter Shor for introducing him to quantum computing, Ethan Bernstein for the lower-bound argument given in one section of the paper, and Gilles Brassard for constructive comments on the conference version.",
        "The paper, “A fast quantum mechanical algorithm for database search”, was posted on arXiv on 31 May 1996 and appeared in the proceedings of STOC 1996, the Symposium on Theory of Computing, held in Philadelphia, pages 212–219. The arXiv copy, revised on 20 November 1996, gives his address as Bell Labs, 600 Mountain Avenue, Murray Hill, New Jersey. Its abstract frames the task as finding one name in a telephone directory of N names in random order. Any classical method, deterministic or probabilistic, has to look at about N/2 names to succeed with probability one half. The quantum algorithm needs O(√N) steps, and the paper notes, citing Bennett and colleagues, that this is within a constant factor of the best any quantum algorithm can do. The Columbia biography reports that this STOC paper has been cited more than 6,700 times.",
        "A year later he published the result for physicists: “Quantum mechanics helps in searching for a needle in a haystack”, posted on 13 June 1997 and printed in Physical Review Letters, volume 79. Its abstract explains the mechanism in one line: entries are examined in superposition, and phases are arranged so that paths to the right answer reinforce while the others cancel.",
      ],
    },
    {
      heading: "The problem: search with nothing but a yes-or-no test",
      paras: [
        "The task Grover solved is easy to state. There is a function f that takes an input x from a set of N possibilities and answers 1 for one special input, the target, and 0 for every other. You may evaluate f as often as you like, but you know nothing about how it works inside. How many evaluations do you need to find the target? Computer scientists call each evaluation a query and the black box an oracle. The model is deliberately harsh: no sorting, no index, no clue that nearby inputs give nearby answers.",
        "Grover’s 2001 paper uses a crossword clue to show why such problems are common. Suppose the clue is a seven-letter word with pattern “_ _ r _ n h _”. A dictionary sorted alphabetically does not help, because the sort is on the first letters, which are the unknown ones. Checking a word against the pattern is trivial, but finding a word that passes means testing candidates. His example: a dictionary of a million words takes about 500,000 lookups on average classically, and about 1,000 quantum steps, since √1,000,000 = 1,000.",
        "The same shape appears whenever checking an answer is fast and nothing better than trying candidates is known, such as finding a key that decrypts a known message. A result about queries applies to any problem dressed as a yes-or-no test, provided the test itself can be built as a reversible quantum circuit. The quantum computer does not scan a stored list; it evaluates f on a superposition of inputs, so practical interest centres on problems where f is a computation, such as checking a candidate key.",
      ],
    },
    {
      heading: "How the algorithm works: a sign flip and an inversion about the average",
      paras: [
        "With n qubits labelling N = 2^n inputs, a Hadamard gate on each qubit puts every label into equal superposition, amplitude 1/√N each. Measuring now would give a uniformly random input, no better than guessing. The algorithm then repeats two operations, together called one Grover iteration.",
        "The first is the oracle call. It leaves every amplitude alone except the target’s, whose sign it flips. A sign flip changes no probability, since probability is the square of the amplitude’s size, so on its own this step does nothing visible. Its effect appears only when it is followed by the second operation, which Grover called the diffusion transform D. In the 1996 paper D is a matrix with entries 2/N off the diagonal and −1 + 2/N on it, and he shows it can be built from Hadamard transforms and a phase change on the all-zero state. In plain terms D replaces every amplitude a by 2m − a, where m is the average of all amplitudes. This is why it is usually called inversion about the average.",
        "Put the two together. After the oracle call the target’s amplitude sits below the average and the others slightly above it, so inverting about the average lowers the others a little and throws the target far above. Each round adds about 2/√N to the target’s amplitude while it is still small, so after about √N rounds the target’s amplitude is close to 1 and a measurement almost surely returns it. The 1996 paper shows that fewer than √(2N) repetitions push the target’s amplitude above 1/√2, which gives a success probability of at least one half.",
      ],
      worked: {
        title: "Grover search on N = 4 inputs (two qubits) with one oracle call",
        steps: [
          "Start in equal superposition: each of the four inputs 00, 01, 10, 11 has amplitude 1/√4 = 0.5. Suppose the target is 10.",
          "Oracle call: flip the sign of the target. The amplitudes become 0.5, 0.5, −0.5, 0.5.",
          "Average amplitude: m = (0.5 + 0.5 − 0.5 + 0.5) / 4 = 1.0 / 4 = 0.25.",
          "Inversion about the average replaces each amplitude a by 2m − a = 0.5 − a. Unmarked inputs: 0.5 − 0.5 = 0. Target: 0.5 − (−0.5) = 1.0.",
          "The state is now exactly the target 10, so a measurement returns it with probability 1.0² = 1.",
          "Classical comparison: with one query you test one input and, if it fails, guess among the remaining three, succeeding with probability 1/4 + (3/4) × (1/3) = 1/2. The quantum version succeeds with certainty using one query.",
        ],
      },
    },
    {
      heading: "The geometry: a rotation in a plane, and why you must stop on time",
      paras: [
        "The cleanest way to see why √N appears is one of the later interpretations Grover lists in his 2001 paper: rotation in a two-dimensional space. However many qubits there are, the state during Grover search always lies in a plane spanned by two directions: the target, and the equal superposition of all non-targets. The starting state lies close to the non-target direction, at a small angle θ from it, where sin θ = 1/√N.",
        "Each of the two operations is a reflection in this plane. The oracle reflects the state across the non-target direction; the diffusion step reflects it across the starting state. Two reflections in a plane make a rotation by twice the angle between the mirrors, so every Grover iteration turns the state by 2θ towards the target. After k iterations the angle from the non-target direction is (2k + 1)θ, and the probability of measuring the target is sin²((2k + 1)θ). To reach the target we want (2k + 1)θ close to 90 degrees. For large N, θ is about 1/√N radians, so k is about (π/4)√N. Boyer, Brassard, Høyer and Tapp gave this kind of closed-form success probability for any number of iterations in their 1996 paper.",
        "The picture also shows a trap. The rotation does not stop at the target. If you run too many iterations, the state swings past and the success probability falls again; run twice the right number and you are back near where you started. Unlike most classical searches, more work can make things worse. The table below, our calculation from the formula, shows the best iteration count for several sizes. For N = 16, three iterations give about 96% success; a fourth swings the state to about 130 degrees and success drops to about 58%.",
      ],
      table: {
        caption: "Single-target search: best iteration count and success probability (our calculation from sin²((2k + 1)θ), sin θ = 1/√N)",
        head: ["N", "Classical average queries (N + 1)/2", "(π/4)√N", "Best k", "Success after k"],
        rows: [
          ["4", "2.5", "1.57", "1", "100%"],
          ["8", "4.5", "2.22", "2", "94.5%"],
          ["16", "8.5", "3.14", "3", "96.1%"],
          ["64", "32.5", "6.28", "6", "99.66%"],
          ["1,024", "512.5", "25.13", "25", "99.95%"],
          ["1,048,576 (2^20)", "524,288.5", "804.25", "804", "above 99.999%"],
        ],
      },
    },
    {
      heading: "Where the idea came from: a discretised Schrödinger equation",
      paras: [
        "Textbooks present the algorithm as two reflections, but Grover’s 2001 paper says that is not how he found it. His stated aim in that paper was to describe the less-known path that led to the algorithm, a path that starts with the Schrödinger equation.",
        "He began by turning the continuous equation into a discrete one: space becomes a grid, and at each small time step every grid point’s amplitude leaks a little into its neighbours, a process that looks like diffusion, while a potential rotates each point’s phase. Building a finite evolution from many small steps of two kinds that do not commute is what he calls Trotter’s formula. The physical intuition is that a wave spread evenly over a landscape tends to gather where the potential is low. So he gave the target state a lower potential by rotating its phase, then removed the grid and connected every state to every other, so that amplitude diffuses equally between all pairs.",
        "In this picture states with equal amplitude exchange nothing on balance, so only the target, whose phase differs, gains. A phase rotation of π/2 gives the biggest gain per step, but the resulting matrix is only approximately unitary, and keeping it close to unitary forces the steps to be tiny. He then asked for a diffusion matrix that is exactly unitary, with one value a on the diagonal and another value b everywhere else. The two unitarity conditions, that each column has length one and that different columns are orthogonal, force |b| ≤ 2/N. Taking b = 2/N gives a = −1 + 2/N, exactly the D of the 1996 paper. With the target’s phase rotated by π instead of π/2, each step adds about 2/√N to the target’s amplitude, and O(√N) steps finish the job. Finally he showed that this D equals −W I₀ W, a Hadamard transform W, a sign flip of the all-zero state, and another W, so it costs only O(log N) elementary gates.",
        "The paper closes with two open requests: a simple two-line reason why √N steps should be expected, and an equally simple argument for why they cannot be beaten. Rigorous proofs existed, by Boyer and colleagues and by Zalka; he wanted intuition to match them.",
      ],
    },
    {
      heading: "Why √N is the limit, and what the algorithm does not do",
      paras: [
        "A quadratic speedup would be unremarkable if a cleverer quantum algorithm could do better. The striking fact is that none can. On 1 January 1997, Bennett, Bernstein, Brassard and Vazirani posted “Strengths and Weaknesses of Quantum Computing”. Relative to an oracle chosen uniformly at random, they showed that with probability 1 a quantum Turing machine cannot solve the class NP in time o(2^(n/2)); with N = 2^n inputs, that is the √N barrier. Their abstract adds that the bound is tight because Grover’s algorithm accepts NP relative to any oracle in O(2^(n/2)) time. Grover’s STOC paper already pointed to their argument.",
        "Two refinements pinned down the constant. Boyer, Brassard, Høyer and Tapp proved a lower bound showing Grover’s algorithm is within about a factor of 2 of optimal in the number of oracle calls. Christof Zalka then closed the gap. His paper, posted on 26 November 1997 and later published in Physical Review A, shows that Grover’s algorithm is optimal for any desired success probability, and that near-certain success needs about (π/4)√N oracle queries. Zalka also showed that quantum search cannot be parallelised better than by dividing the search space among independent machines, a result that becomes important in cryptography.",
        "These proofs say what the algorithm does not do. It does not solve NP-complete problems in polynomial time. Searching all 2^n assignments of n variables still takes about 2^(n/2) steps. Grover made the point himself in 1996: a search taking only O(log^k N) steps would yield polynomial-time algorithms for NP-complete problems, and the lower bound rules that out for black-box search. A faster quantum method for a specific hard problem would have to exploit its structure, as Shor’s algorithm does.",
        "Nor does the speedup survive contact with every practical cost. The count is of oracle calls, but each call is a full quantum evaluation of the test function, and each iteration must run one after another. NIST’s security criteria, discussed below, treat this long serial requirement as a real obstacle for an attacker.",
      ],
    },
    {
      heading: "Many targets, counting and amplitude amplification",
      paras: [
        "Real problems often have more than one solution. If t of the N inputs are marked, the same geometry holds with sin θ = √(t/N), so about (π/4)√(N/t) iterations suffice. The difficulty is that t is usually unknown, and because of overshoot a wrong guess can leave the success probability low. Boyer, Brassard, Høyer and Tapp, in a paper posted on 23 May 1996, solved this with an algorithm that finds a marked element without knowing t in advance. Combining Grover’s iteration with ideas from Shor’s algorithm, they also introduced approximate quantum counting: estimating t itself. Grover’s 1996 paper had suggested a cruder fix: repeat the search over a range of possible numbers of solutions.",
        "In 2000 Brassard, Høyer, Mosca and Tapp turned the idea into a general tool in “Quantum Amplitude Amplification and Estimation”. Take any quantum algorithm A, without measurements, that produces a superposition in which a good outcome would be measured with probability a. Rerunning A and checking until success takes about 1/a attempts on average. Amplitude amplification finds a good outcome using about 1/√a applications of A and its inverse, whether or not a is known in advance. Grover search is the special case where A is the Hadamard layer and a = 1/N. Their main result, amplitude estimation, estimates a itself with a quadratic saving over repeated sampling, and they apply it to optimal counting algorithms.",
        "This is why Grover’s algorithm matters beyond search: any quantum subroutine that succeeds only sometimes can be boosted quadratically. Brassard and colleagues describe extending the same quadratic speedup to a large family of search problems for which good classical heuristics already exist, so the gain applies on top of a clever classical method rather than only against brute force.",
      ],
      worked: {
        title: "Two targets among eight: one iteration is exactly enough",
        steps: [
          "N = 8 inputs (three qubits), t = 2 targets. Start with each amplitude 1/√8 ≈ 0.354.",
          "Angle: sin θ = √(t/N) = √(2/8) = 0.5, so θ = 30°.",
          "After one iteration the angle from the non-target direction is 3θ = 90°, so the success probability is sin² 90° = 1.",
          "Check with amplitudes: flip the two targets to −0.354; the average is (6 × 0.354 − 2 × 0.354)/8 ≈ 0.177. Each target becomes 2 × 0.177 + 0.354 ≈ 0.707; each other input becomes 2 × 0.177 − 0.354 = 0. The two targets each have probability 0.707² ≈ 0.5, total 1.",
          "Had we assumed only one target and run the k = 2 iterations from the earlier table, the angle would be 5θ = 150°, and the success probability would fall to sin² 150° = 0.25. Knowing t matters.",
        ],
      },
    },
    {
      heading: "A search that cannot overshoot: Grover’s 2005 fixed-point algorithm",
      paras: [
        "From 1998 to 2008 Grover worked in Physics Research at Bell Labs and was promoted to Distinguished Member of Technical Staff in 2002. A notable paper from this period addresses the overshoot problem directly. “A different kind of quantum search”, posted on 28 March 2005 and published in Physical Review Letters, volume 95, replaces the two sign flips of the original algorithm with selective phase shifts of π/3. His abstract explains the difference in behaviour: the original algorithm moves uniformly around a two-dimensional space, while the new one has a fixed point it tends towards, more like a classical search that only gets closer. He suggested this could give more robust search and new approaches to error correction.",
        "In practice the starting success probability is often not known exactly, because of imperfect preparation, noise or an unknown number of solutions. The standard iteration rotates by an amount that depends on that unknown, and can rotate past the target. A π/3 step, by our calculation in the example below, turns a failure probability ε into ε³, which is never larger than ε, so the step cannot make things worse however close the state started. The point of the method is robustness when the starting success probability is reasonable but uncertain.",
      ],
      worked: {
        title: "Standard step versus π/3 step when the start is already 75% right (our calculation)",
        steps: [
          "Suppose a preparing operation U gives the target with probability 1 − ε = 0.75, so the failure probability is ε = 0.25.",
          "Standard Grover step: the state’s angle from the non-target direction satisfies sin² θ = 0.75, so θ = 60°. One iteration moves it to 3θ = 180°, and the success probability becomes sin² 180° = 0. The search overshoots completely.",
          "π/3 step: apply U, a phase shift of π/3 on the target, the inverse of U, a phase shift of π/3 on the starting state, then U again. Working through the 2 × 2 matrices gives a failure probability of exactly ε³.",
          "With ε = 0.25, the new failure probability is 0.25³ = 0.015625, so success rises to about 98.4%.",
          "Starting instead from ε = 0.5 gives 0.5³ = 0.125 (87.5% success), and from ε = 0.1 gives 0.001 (99.9%). The step never makes things worse, which is the fixed-point property.",
        ],
      },
    },
    {
      heading: "Grover search on real hardware: a trapped-ion test in 2017",
      paras: [
        "Grover’s algorithm is small enough to run on a handful of qubits. A careful example is “Complete 3-Qubit Grover search on a programmable quantum computer” by C. Figgatt, D. Maslov, K. A. Landsman, N. M. Linke, S. Debnath and C. Monroe, published in Nature Communications (volume 8, article 1918) in 2017.",
        "The team used a chain of five trapped ytterbium-171 ions. Three qubits held the eight-item search space. They tested two styles of oracle: a phase oracle that flips the sign of the marked state directly, using the three data qubits, and a Boolean oracle that adds an ancilla qubit, for five qubits in total. They searched for one marked item and for two marked items, each time with a single Grover iteration, reported average success probabilities, and compared them with a classical strategy of one query plus a guess.",
        "The results show both the promise and the limits of hardware at that time. With one marked item, the phase oracle found it 43.7% of the time on average and the Boolean oracle 38.9%, compared with 25% for the classical strategy and a theoretical 78.1% for a perfect machine. With two marked items, the measured success rates were 75.3% and 67.9%, against 46.4% classically and a theoretical 100%. Every quantum result beat the classical benchmark, but hardware imperfections took away a large part of the ideal advantage.",
        "Scaling up is harder than it looks. Because the iterations must run one after another, the circuit depth grows like √N, and the oracle for a useful problem is itself a large circuit. Useful sizes therefore need error-corrected logical qubits.",
      ],
      table: {
        caption: "Three-qubit Grover search on trapped ions, one iteration (Figgatt et al., Nature Communications 8, 1918, 2017)",
        head: ["Case", "Phase oracle (measured)", "Boolean oracle (measured)", "Classical, one query and a guess", "Ideal quantum"],
        rows: [
          ["One marked item of 8", "43.7%", "38.9%", "25%", "78.1%"],
          ["Two marked items of 8", "75.3%", "67.9%", "46.4%", "100%"],
        ],
      },
      worked: {
        title: "Where the 78.1% and 25% for one marked item come from",
        steps: [
          "N = 8, one target. Starting amplitude 1/√8 ≈ 0.3536 on each input.",
          "Oracle flips the target to −0.3536. Average = (7 × 0.3536 − 0.3536)/8 = 6 × 0.3536 / 8 ≈ 0.2652.",
          "Inversion about the average: target becomes 2 × 0.2652 + 0.3536 ≈ 0.8839; each other input becomes 2 × 0.2652 − 0.3536 ≈ 0.1768.",
          "Success probability 0.8839² ≈ 0.7813, which is exactly 25/32 = 78.125%. Check: the remaining seven inputs carry 7 × 0.1768² ≈ 0.2188, and the two parts add to 1.",
          "Angle check: sin θ = 1/√8 gives θ ≈ 20.7°; one iteration gives 3θ ≈ 62.1°, and sin² 62.1° ≈ 0.781. A second iteration (5θ ≈ 103.5°) would raise this to about 94.5%.",
          "Classical benchmark: query one input (success 1/8), and if it fails guess one of the other seven (7/8 × 1/7 = 1/8). Total 2/8 = 25%, the figure the paper uses.",
        ],
      },
    },
    {
      heading: "What Grover search means for cryptography",
      paras: [
        "The most widely discussed application of Grover’s algorithm is attacking symmetric encryption. If a block cipher has a k-bit key and an attacker holds a known plaintext and its ciphertext, testing a candidate key is a yes-or-no question, so Grover search finds the key in about (π/4)√(2^k) = (π/4)2^(k/2) evaluations instead of about 2^(k−1). In naive terms a 128-bit key offers 64 bits of quantum security.",
        "Standards bodies have treated this carefully rather than simply halving key lengths. The US National Institute of Standards and Technology, in the security criteria for its post-quantum standardisation process (with a call for proposals dated December 2016), defines five security categories. Categories 1, 3 and 5 are pegged to key search on AES-128, AES-192 and AES-256; categories 2 and 4 to collision search on 256-bit and 384-bit hash functions. Any attack on a candidate must cost at least as much as the reference attack, quantum or classical.",
        "NIST’s page notes that Grover’s algorithm needs a long serial computation, and that a real attacker running many smaller instances in parallel gets a less dramatic speedup. It therefore introduces MAXDEPTH, a cap on serial logical gates, with plausible values of 2^40 (roughly a year of envisioned quantum computing), 2^64 (a decade of classical computing) and 2^96 (a millennium of atomic-scale qubits at light speed). Its estimate for quantum key search on AES-128 is 2^170 / MAXDEPTH gates. The arithmetic below shows why, using Zalka’s result that quantum search parallelises no better than splitting the space.",
        "The contrast with Shor’s algorithm, which solves factoring and discrete logarithms in polynomial time, is the key point. Grover search only shrinks the margin of a symmetric cipher, and the margin grows back with a longer key, which is why NIST’s higher categories are defined simply by AES-192 and AES-256.",
      ],
      table: {
        caption: "NIST post-quantum security categories and estimated attack costs (NIST CSRC security evaluation criteria page)",
        head: ["Category", "Reference attack", "Quantum gate estimate", "Classical gate estimate"],
        rows: [
          ["1", "Key search on AES-128", "2^170 / MAXDEPTH", "2^143"],
          ["2", "Collision search on SHA3-256", "not given", "2^146"],
          ["3", "Key search on AES-192", "2^233 / MAXDEPTH", "2^207"],
          ["4", "Collision search on SHA3-384", "not given", "2^210"],
          ["5", "Key search on AES-256", "2^298 / MAXDEPTH", "2^272"],
        ],
      },
      worked: {
        title: "Why a depth limit makes Grover key search much more expensive (our calculation, counting iterations only)",
        steps: [
          "Unlimited depth: for a 128-bit key, N = 2^128 and (π/4)√N = (π/4) × 2^64 ≈ 1.45 × 10^19 Grover iterations, about 2^63.7, run one after another on one machine.",
          "Now cap the serial run at T = 2^40 iterations per machine (ignoring the many gates inside each iteration). Split the key space among S machines, each searching N/S keys. Each needs (π/4)√(N/S) iterations.",
          "Set (π/4)√(N/S) = 2^40. Squaring: (π/4)² × N/S = 2^80, so S = 0.617 × 2^128 / 2^80 = 0.617 × 2^48 ≈ 1.7 × 10^14 machines.",
          "Total iterations across all machines: S × T ≈ 0.617 × 2^48 × 2^40 ≈ 2^87.3, compared with 2^63.7 without the cap.",
          "General rule: with depth capped at T, total work is about (π/4)² × N / T. Halving the allowed depth doubles the total work. This is the same scaling as NIST’s 2^170 / MAXDEPTH estimate, which also counts the gates inside each AES evaluation.",
        ],
      },
    },
    {
      heading: "After Bell Labs: is quantum search a property of nature?",
      paras: [
        "Grover retired from Bell Labs in 2008 and has since worked as an independent researcher. His Columbia seminar asked “Is Quantum Searching a Universal Property of Nature?”. The abstract notes that quantum searching, unlike algorithms for one specific problem, is used in designing many others, and reports that researchers have hypothesised that some natural processes rely on it: energy transfer in photosynthesis, crack detection and the number of base amino acids in genes.",
        "These are hypotheses, and the abstract presents them as such. None of the pages we opened reports an experiment confirming that a biological process runs Grover search; that would need evidence that the systems stay quantum coherent and actually implement the two reflections.",
        "A numerical fact that bears on the genetic-code suggestion can be checked with the formulas above. A Grover search can find a single target with certainty, not just high probability, when (2Q + 1)θ equals exactly 90 degrees for Q oracle calls, with sin θ = 1/√N. Solving for N gives N = 1 / sin²(90° / (2Q + 1)). For Q = 1 this gives N = 4; for Q = 2, N ≈ 10.5; for Q = 3, N ≈ 20.2. The numbers 4 and 20 are the counts of DNA bases and of standard amino acids. Whether that is a deep fact or a coincidence is exactly the open question.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Quantum search algorithm",
      year: "1996",
      description:
        "Presented at STOC 1996 and posted on arXiv on 31 May 1996, the algorithm finds one marked input among N using O(√N) oracle queries, against about N/2 for any classical method. It alternates a sign flip of the marked state with an inversion about the average amplitude. Later proofs by Bennett, Bernstein, Brassard and Vazirani, by Boyer, Brassard, Høyer and Tapp, and by Zalka showed that no quantum algorithm can search an unstructured space faster.",
    },
    {
      title: "The diffusion transform and its efficient construction",
      year: "1996–2001",
      description:
        "Grover defined a diffusion matrix with 2/N off the diagonal and −1 + 2/N on it and showed it can be built from two Hadamard layers around a sign flip of the all-zero state, so it costs only O(log N) gates. His 2001 paper derives this matrix from a discretised Schrödinger equation, showing that unitarity forces off-diagonal entries no larger than 2/N.",
    },
    {
      title: "Foundation for amplitude amplification and counting",
      year: "1996–2000",
      description:
        "The sign-flip-and-reflect structure was generalised by Boyer, Brassard, Høyer and Tapp to unknown numbers of solutions and approximate counting, and by Brassard, Høyer, Mosca and Tapp into amplitude amplification and estimation. These let any quantum subroutine with success probability a be boosted with about 1/√a repetitions, and let probabilities be estimated quadratically faster than by sampling.",
    },
    {
      title: "Fixed-point quantum search",
      year: "2005",
      description:
        "In “A different kind of quantum search”, Physical Review Letters volume 95, Grover replaced the sign flips with π/3 phase shifts. The new procedure tends towards a fixed point instead of rotating past the answer, so it cannot overshoot when the starting success probability is uncertain. He proposed it as a route to more robust search and to new error-correction ideas.",
    },
  ],
  honors: [{ year: "2021", name: "Distinguished Alumni Award, Indian Institute of Technology Delhi" }],
  publications: [
    {
      title: "A fast quantum mechanical algorithm for database search",
      year: "1996",
      venue: "Proceedings of STOC 1996 (Symposium on Theory of Computing), Philadelphia, pages 212–219",
      url: "https://arxiv.org/abs/quant-ph/9605043",
    },
    {
      title: "Quantum mechanics helps in searching for a needle in a haystack",
      year: "1997",
      venue: "Physical Review Letters 79 (DOI 10.1103/PhysRevLett.79.325)",
      url: "https://arxiv.org/abs/quant-ph/9706033",
    },
    {
      title: "From Schrödinger’s equation to the quantum search algorithm",
      year: "2001",
      venue: "arXiv quant-ph/0109116; journal DOI 10.1007/s12043-001-0128-3",
      url: "https://arxiv.org/abs/quant-ph/0109116",
    },
    {
      title: "A different kind of quantum search",
      year: "2005",
      venue: "Physical Review Letters 95 (DOI 10.1103/PhysRevLett.95.150501)",
      url: "https://arxiv.org/abs/quant-ph/0503205",
    },
  ],
  legacy: [
    "Grover’s algorithm and Shor’s are complementary. Shor’s algorithm gives an exponential speedup but only for problems with special algebraic structure. Grover’s gives a modest quadratic speedup but for almost any problem whose answers can be checked. Together they set the field’s expectations: large gains where structure exists, a firm √N ceiling where it does not.",
    "The lower bounds that followed his paper, by Bennett, Bernstein, Brassard and Vazirani and then by Zalka, pinned down the exact quantum query cost of unstructured search, down to the constant π/4. That precision shaped the field’s view of NP-complete problems: quantum computers are not expected to solve them efficiently, and any claim otherwise has to explain how it escapes the black-box bound.",
    "Amplitude amplification and amplitude estimation, built directly on his iteration, turn his iteration into general tools: any quantum subroutine that succeeds with probability a can be boosted with about 1/√a repetitions, and a itself can be estimated quadratically faster than by sampling. Brassard and colleagues also showed that the same speedup can be layered on top of good classical heuristics.",
    "In cryptography, his algorithm fixed the reference point for symmetric security against quantum attackers. NIST’s post-quantum security categories are defined by the cost of Grover-style key search on AES-128, AES-192 and AES-256, with explicit allowance for the fact that Grover search runs serially and parallelises poorly.",
  ],
  misconceptions: [
    {
      myth: "Grover’s algorithm searches a database instantly by checking every entry at once.",
      fact: "It needs about (π/4)√N oracle calls, run one after another. For a million items that is about 785 calls rather than about 500,000 classical checks: a large saving, but nowhere near one step.",
    },
    {
      myth: "Grover’s algorithm lets quantum computers solve NP-complete problems efficiently.",
      fact: "Searching 2^n possibilities still takes about 2^(n/2) steps, which is exponential. Bennett, Bernstein, Brassard and Vazirani proved that black-box search cannot be done faster, and Grover himself noted that a much faster search would imply polynomial-time algorithms for NP-complete problems.",
    },
    {
      myth: "Running more Grover iterations always improves the answer.",
      fact: "The state rotates towards the target and then past it. For N = 16, three iterations give about 96% success but four give about 58%. Grover’s 2005 π/3 variant was designed to avoid this overshoot.",
    },
    {
      myth: "Grover’s algorithm breaks AES.",
      fact: "It reduces brute-force key search from about 2^k to about 2^(k/2) evaluations in theory, and the serial nature of the algorithm makes real attacks costlier still. NIST uses AES-128, AES-192 and AES-256 key search as the yardsticks for its post-quantum security categories.",
    },
  ],
  faq: [
    {
      q: "What problem does Grover’s algorithm solve?",
      a: "It finds an input that a black-box test accepts, when nothing about the test’s structure can be exploited. With N possible inputs and one accepted input, a classical computer needs about N/2 tests on average, while Grover’s algorithm needs about (π/4)√N quantum evaluations of the test. The same method works when several inputs are accepted, taking about (π/4)√(N/t) evaluations for t accepted inputs. It applies to any problem that can be phrased as checking candidate answers, provided the check can be built as a quantum circuit.",
    },
    {
      q: "Where and when did Grover publish the algorithm?",
      a: "“A fast quantum mechanical algorithm for database search” was posted on arXiv on 31 May 1996 and appeared in the STOC 1996 proceedings, pages 212–219. A paper for physicists, “Quantum mechanics helps in searching for a needle in a haystack”, was posted on 13 June 1997 and published in Physical Review Letters volume 79. At the time he was at Bell Labs in Murray Hill, New Jersey.",
    },
    {
      q: "How did Grover come to quantum computing?",
      a: "His 2001 paper says he started investigating quantum algorithms in 1995. The acknowledgements of his 1996 paper thank Peter Shor for introducing him to quantum computing, along with Ethan Bernstein for a lower-bound argument and Gilles Brassard for comments. His own account of the route to the algorithm begins with a discretised Schrödinger equation and the idea of amplitude collecting in a low-potential state, not with the reflection picture usually taught today.",
    },
    {
      q: "Why is the speedup quadratic and not exponential?",
      a: "Each Grover iteration rotates the quantum state by an angle of about 2/√N radians towards the target, so about (π/4)√N iterations are needed to turn it a quarter circle. Bennett, Bernstein, Brassard and Vazirani proved in 1997 that no quantum algorithm can do better than order √N queries for unstructured search, and Zalka showed the exact constant π/4 is optimal. An exponential speedup would need problem structure, as in Shor’s factoring algorithm.",
    },
    {
      q: "Has Grover’s algorithm been run on real quantum computers?",
      a: "Yes, at small sizes. One example is a 2017 experiment by Figgatt, Maslov, Landsman, Linke, Debnath and Monroe, reported in Nature Communications, which ran a complete three-qubit Grover search on trapped ytterbium ions. With one marked item among eight, the best average success rate was 43.7%, above the 25% classical benchmark but below the ideal 78.1%. Large instances will need error-corrected qubits.",
    },
    {
      q: "Does Grover’s algorithm make AES encryption unsafe?",
      a: "It weakens brute-force key search from about 2^k to about 2^(k/2) cipher evaluations in principle, but it does not break AES outright. NIST notes that Grover search is a long serial computation and that parallel attacks give a smaller speedup. Its post-quantum security categories use key search on AES-128, AES-192 and AES-256 as reference levels, with quantum cost estimates such as 2^170 / MAXDEPTH gates for AES-128.",
    },
    {
      q: "What is Grover’s fixed-point search?",
      a: "It is a 2005 variant in which the two sign flips are replaced by phase shifts of π/3. The standard algorithm rotates steadily and can pass the target if run too long or if the starting success probability is not known exactly. The π/3 version tends towards a fixed point, so extra steps never make the answer worse. In the simplest case one step reduces a failure probability ε to ε³, by our calculation.",
    },
    {
      q: "What is Grover’s nationality, and when was he born?",
      a: "The pages we opened for this profile, the IIT Delhi Distinguished Alumni Award citation and a Columbia University seminar biography, do not state his date or place of birth or his nationality. They record a BTech from IIT Delhi in 1981, master’s degrees from Caltech and Stanford, a Stanford PhD in 1984 and a career at Bell Labs. We have not guessed the missing facts from where he studied or worked.",
    },
  ],
  related: [
    { label: "Grover’s algorithm", href: "/algorithms/grovers-algorithm" },
    { label: "Grover’s algorithm lesson", href: "/learn/grovers-algorithm" },
    { label: "Build Grover’s algorithm step by step", href: "/grovers-builder" },
    { label: "Quantum amplitude amplification", href: "/algorithms/quantum-amplitude-amplification" },
    { label: "Quantum amplitude estimation", href: "/algorithms/quantum-amplitude-estimation" },
    { label: "Quantum counting", href: "/algorithms/quantum-counting" },
    { label: "Query complexity", href: "/dictionary/query-complexity" },
    { label: "Quantum oracle", href: "/dictionary/quantum-oracle" },
    { label: "Grover attack lab", href: "/grover-attack-lab" },
    { label: "Post-quantum cryptography and NIST standards", href: "/learn/post-quantum-cryptography-nist-standards" },
  ],
  relatedPeople: ["peter-shor", "gilles-brassard", "ethan-bernstein", "umesh-vazirani", "charles-bennett", "christopher-monroe"],
  reviewed: "December 2026",
  sources: [
    {
      title: "IIT Delhi Alumni: Distinguished Alumni Award 2021, Dr Lov K. Grover",
      url: "https://alumni.iitd.ac.in/distinguished-alum-award/394",
      note: "Award year 2021 and its recognition of teaching and research; BTech Electrical Engineering 1981; master’s degrees from Caltech and Stanford; Stanford PhD 1984; Bell Labs and Cornell positions with dates; retirement in 2008.",
    },
    {
      title: "Columbia University Data Science Institute: Dr. Lov Grover, “Is Quantum Searching a Universal Property of Nature?”",
      url: "https://datascience.columbia.edu/event/dr-lov-grover-is-quantum-searching-a-universal-property-of-nature",
      note: "Speaker biography: degrees, Bell Labs 1984–2008 (CAD, simulated annealing VLSI system, return to CAD in 1994, Physics Research 1998–2008, promotion in 2002), Cornell 1987–1994, independent research since 2008, citation count of the STOC paper; seminar abstract on natural processes.",
    },
    {
      title: "L. K. Grover, A fast quantum mechanical algorithm for database search (arXiv quant-ph/9605043)",
      url: "https://arxiv.org/abs/quant-ph/9605043",
      note: "Abstract page and full text: submission 31 May 1996, revision 20 November 1996, STOC 1996 Philadelphia pages 212–219, Bell Labs Murray Hill address, the algorithm and diffusion matrix, the √(2N) bound, remarks on NP, and acknowledgements to Shor, Bernstein and Brassard.",
    },
    {
      title: "L. K. Grover, Quantum mechanics helps in searching for a needle in a haystack (arXiv quant-ph/9706033)",
      url: "https://arxiv.org/abs/quant-ph/9706033",
      note: "Submission 13 June 1997, revision 17 July 1997, Physical Review Letters DOI 10.1103/PhysRevLett.79.325, and the abstract’s phone-book framing and interference explanation.",
    },
    {
      title: "L. K. Grover, From Schrödinger’s Equation to the Quantum Search Algorithm (arXiv quant-ph/0109116)",
      url: "https://arxiv.org/abs/quant-ph/0109116",
      note: "Abstract page and full text: start of his quantum work in 1995, the derivation from a discretised Schrödinger equation, the |b| ≤ 2/N unitarity bound, D = −W I₀ W, the crossword example, the Calcutta January 2000 presentation, and journal DOI.",
    },
    {
      title: "C. H. Bennett, E. Bernstein, G. Brassard and U. Vazirani, Strengths and Weaknesses of Quantum Computing (arXiv quant-ph/9701001)",
      url: "https://arxiv.org/abs/quant-ph/9701001",
      note: "Submission 1 January 1997 and the abstract: NP not solvable in time o(2^(n/2)) relative to a random oracle with probability 1, and tightness via Grover’s algorithm.",
    },
    {
      title: "M. Boyer, G. Brassard, P. Høyer and A. Tapp, Tight bounds on quantum searching (arXiv quant-ph/9605034)",
      url: "https://arxiv.org/abs/quant-ph/9605034",
      note: "Submission 23 May 1996 and the abstract: closed-form success probability, search with an unknown number of solutions, approximate counting, and a lower bound placing Grover’s algorithm within about a factor of 2 of optimal.",
    },
    {
      title: "C. Zalka, Grover’s quantum searching algorithm is optimal (arXiv quant-ph/9711070)",
      url: "https://arxiv.org/abs/quant-ph/9711070",
      note: "Submission 26 November 1997, Physical Review A DOI, and the abstract: exact optimality for any success probability, (π/4)√N queries for near-certain success, and no parallel speedup beyond splitting the search space.",
    },
    {
      title: "G. Brassard, P. Høyer, M. Mosca and A. Tapp, Quantum Amplitude Amplification and Estimation (arXiv quant-ph/0005055)",
      url: "https://arxiv.org/abs/quant-ph/0005055",
      note: "Submission 15 May 2000 and the abstract: amplitude amplification with about 1/√a applications, known or unknown a, amplitude estimation and counting as applications.",
    },
    {
      title: "L. K. Grover, A different kind of quantum search (arXiv quant-ph/0503205)",
      url: "https://arxiv.org/abs/quant-ph/0503205",
      note: "Submission 28 March 2005, Physical Review Letters DOI 10.1103/PhysRevLett.95.150501, and the abstract: π/3 selective phase shifts, a fixed point in state space, robustness and error-correction motivation.",
    },
    {
      title: "C. Figgatt et al., Complete 3-Qubit Grover search on a programmable quantum computer, Nature Communications 8, 1918 (2017)",
      url: "https://www.nature.com/articles/s41467-017-01904-7",
      note: "Authors, five trapped ¹⁷¹Yb⁺ ions, phase and Boolean oracles, measured average success rates for one and two marked items, the classical benchmarks and theoretical one-iteration values.",
    },
    {
      title: "NIST CSRC: Post-Quantum Cryptography, Security (Evaluation Criteria)",
      url: "https://csrc.nist.gov/projects/post-quantum-cryptography/post-quantum-cryptography-standardization/evaluation-criteria/security-(evaluation-criteria)",
      note: "The five security categories, the remarks on Grover’s algorithm being serial and parallel attacks being less effective, MAXDEPTH values 2^40, 2^64 and 2^96, and the gate-cost table for AES and SHA3.",
    },
  ],
};
