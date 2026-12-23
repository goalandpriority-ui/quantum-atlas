import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check, circuit, g } from "../lessonBuild";

export const whyNeedQcLesson: Lesson = {
  slug: "why-we-need-quantum-computers",
  level: 9,
  levelTitle: "Plain-English Explainers",
  title: "Why We Need Quantum Computers",
  seoTitle: "Why Do We Need Quantum Computers? What They Can Do, What They Can’t, and Which Problems Really Benefit",
  description:
    "Why quantum computers are being built, explained honestly: three kinds of problems where they may help (simulating nature, factoring, search), the difference between exponential and quadratic speed-ups with real numbers, why error-correction overhead can swallow a quadratic gain, what they cannot do, and how to judge a ‘quantum advantage’ claim.",
  intro: [
    "Nobody needs a quantum computer to read email, run a spreadsheet or play a game. The honest answer to ‘why do we need quantum computers?’ is that there is a narrow but important set of problems where the best known classical methods become impossibly slow, and where the rules of quantum mechanics suggest a better route. This page sorts those problems from the hype.",
    "The previous page explained how the machine works: amplitudes, gates and interference. This one explains what that buys you. It separates three kinds of benefit (a huge speed-up, a modest speed-up, and none), puts numbers on the difference, shows why a modest speed-up can vanish once you count how slow an error-corrected quantum step is, and ends with questions to ask whenever you read a claim that a quantum computer has done something remarkable.",
    "Every outside fact here comes from a paper or official page that is listed at the bottom, with a note on what was checked. The tables, toy examples and break-even sums are my own arithmetic, done in NumPy, and are labelled as such.",
  ],
  youWillLearn: [
    "The three categories of problem where quantum computers are expected to matter, and the papers behind each.",
    "Why simulating nature was the original motivation, as Feynman put it in 1981.",
    "How a factoring machine would threaten today’s public-key encryption, and how big such a machine would have to be according to a 2025 estimate.",
    "The difference between exponential and quadratic speed-ups, with computed numbers.",
    "Why a quadratic speed-up may need hours, days or centuries of running before it beats an ordinary computer.",
    "Why loading data and reading answers limit the benefit.",
    "A checklist for judging whether a problem, or a headline, is likely to benefit.",
  ],
  prerequisites: [{ slug: "how-a-quantum-computer-works", title: "How a Quantum Computer Works" }],
  next: [
    { slug: "common-quantum-myths-explained", title: "Common Quantum Myths, One by One" },
    { slug: "post-quantum-cryptography-explained-simply", title: "Post-Quantum Cryptography, Explained Simply" },
    { slug: "quantum-computing-in-medicine-and-chemistry", title: "Quantum Computing in Medicine and Chemistry" },
    { slug: "shors-algorithm", title: "Shor’s Algorithm" },
    { slug: "grovers-algorithm", title: "Grover’s Algorithm" },
  ],
  checkedOn: "December 23, 2026",
  refsNote:
    "The explanations, examples and numbers on this page were written and computed for this site (NumPy 2.5.3); the circuit widget is a QuantumAtlas simulation. Each reference below was opened on 23 December 2026, and its note says what was checked there (for arXiv papers, whether only the abstract page or the full text was read). Resource estimates and hardware figures are the authors’ reported values at the date of the source.",
  sections: [
    {
      id: "honest",
      heading: "The honest starting point",
      blocks: [
        p("A quantum computer is a specialist. The right comparison is with a graphics card or a telescope: a very powerful tool for particular jobs, useless for others. If you hear that quantum computers will ‘replace’ classical ones, or that they solve every problem by trying all answers at once, the previous page should have made you sceptical. The myths page takes those claims one at a time."),
        p("What is true is that quantum mechanics offers a new way of computing, and that for a few well-understood problems the new way is dramatically better on paper. Three groups are worth separating, because the evidence behind them is of different strength. A speed-up means how much faster one method gets than another as the problem grows."),
        table(
          ["Group", "Example problem", "How large is the expected advantage?", "Where the claim comes from"],
          [
            ["Simulating quantum systems", "The energy levels of a molecule or material", "Potentially very large: for the hardest cases the classical cost grows exponentially with size", "Feynman’s 1981 proposal; Preskill’s 2021 review states the exponential classical cost for the hardest instances"],
            ["Factoring and related maths", "Finding the prime factors of a huge number", "Very large: Shor’s method runs in a time that grows only as a power of the number of digits", "Shor’s paper, which calls these problems ‘generally thought to be hard’ classically"],
            ["Search and some optimisation", "Finding one item in an unsorted list", "Moderate: a square-root speed-up", "Grover’s paper, which says his method is within a small constant factor of the fastest possible quantum method"],
            ["Most everyday computing", "Spreadsheets, web pages, video", "None expected", "No known quantum algorithm offers a gain"],
          ],
          "A rough sorting. The first three rows are the reason quantum computers are being built. The last row is the majority of what computers do."
        ),
        diagram("algo-landscape", "Families of quantum algorithms placed in three columns by size of speed-up. Super-polynomial: Shor’s factoring (filled), quantum simulation (hollow, because strong classical approximations exist) and the HHL linear-systems method (hollow, four caveats apply). Quadratic: Grover search and methods built on it such as minimum finding (filled). No proven gain: variational methods such as VQE (hollow, heuristic). Filled means a proven or standard result; hollow means conditional on assumptions or unproven."),
      ],
    },
    {
      id: "nature",
      heading: "Reason one: nature is quantum, and classical machines struggle to copy it",
      blocks: [
        p("The idea is older than any of the algorithms. John Preskill’s 2021 article ‘Quantum computing 40 years later’ recalls that in May 1981 Richard Feynman spoke on ‘Simulating physics with computers’. Feynman wanted a simulation whose number of computer parts grows in proportion to the size of the physical system, and he argued that a many-particle quantum state is a function of too many variables for an ordinary computer. His proposed way out was a machine of a different kind, built from quantum parts. Preskill quotes his summary: ‘Nature isn’t classical, dammit.’"),
        p("Here is the arithmetic behind that complaint. To describe n two-level quantum pieces exactly, you need 2ⁿ complex numbers called amplitudes. Storing each one at 16 bytes (two 8-byte numbers, for its real and imaginary parts) gives the table below."),
        table(
          ["Quantum pieces n", "Amplitudes to store, 2ⁿ", "Naive memory at 16 bytes each"],
          [["30", "1.07 × 10⁹", "17 gigabytes"], ["40", "1.10 × 10¹²", "17.6 terabytes"], ["50", "1.13 × 10¹⁵", "18 petabytes"]],
          "Computed: 2ⁿ × 16 bytes. Each added piece doubles the cost. The GPU comparison page turns this into a count of graphics cards."
        ),
        p("Preskill’s review states the scaling plainly: for the hardest instances, the running time of classical simulation grows exponentially with the number of qubits, while a quantum simulation grows only like a power of n. A quantum computer stores the state in its own qubits, so n qubits take n pieces of hardware rather than 2ⁿ stored numbers."),
        p("That does not mean every molecule needs a quantum computer. The phrase ‘hardest instances’ matters: ordinary chemistry software handles a great many molecules well with approximations. The medicine and chemistry page explains where those approximations work and where they fail. The argument here is only about the cases where they fail."),
        callout("What would be gained, and when", "Preskill names computational chemistry for pharmaceuticals, nitrogen fixation and energy storage as likely high-impact uses, and calls simulation the application most likely to have broad impact. He also estimates that such chemistry or materials applications may need more than 100,000 physical qubits at a 0.1% error rate. That is a statement about future machines, not a result already achieved."),
      ],
    },
    {
      id: "factoring",
      heading: "Reason two: factoring, and why it matters for security",
      blocks: [
        p("Multiplying two large prime numbers is easy. Recovering the primes from their product, when the product has hundreds of digits, is a different matter. Peter Shor’s paper, posted to arXiv in August 1995, says that factoring and the related ‘discrete logarithm’ problem are generally thought to be hard on a classical computer, and that both underpin proposed cryptosystems. It then gives quantum algorithms for both whose running time is polynomial in the input size, meaning it grows as a power of the number of digits rather than exponentially."),
        p("NIST’s 2026 transition report, NIST IR 8547, lists RSA and the elliptic-curve methods among the ‘quantum-vulnerable’ public-key algorithms. The report groups them by job: setting up shared keys (key establishment) and digital signatures. The catch is the size of machine required."),
        example(
          "How big a machine, according to a 2025 estimate",
          "Craig Gidney’s paper of 21 May 2025, whose abstract I read, estimates the resources to factor a 2048-bit RSA number.",
          "His answer: fewer than a million noisy qubits, running for less than a week.",
          "The 2019 estimate by Gidney and Ekerå for the same task had been 20 million noisy qubits and eight hours. So the qubit count fell by a factor of at least 20 million ÷ 1 million = 20, and the time rose by a factor of up to 168 hours ÷ 8 hours = 21 (a week is 7 × 24 = 168 hours; my arithmetic from the stated bounds).",
          "The assumptions, unchanged from 2019: a square grid of qubits with nearest-neighbour connections, a uniform gate error of 0.1%, a surface-code cycle time of 1 microsecond and a control-system reaction time of 10 microseconds.",
          "These are estimates on paper under stated assumptions. They do not say that such a machine exists, or when it will."
        ),
        p("The response has already started. On August 13, 2024, NIST’s Computer Security Resource Center announced that the Secretary of Commerce had approved three standards, FIPS 203, 204 and 205, which it says are designed to resist future attacks by quantum computers. NIST IR 8547 then sets dates: quantum-vulnerable signature algorithms deprecated after 2030 and disallowed under NIST standards after 2035. The same report says symmetric ciphers such as AES are significantly less vulnerable, and that NIST does not expect to need to move away from them."),
        p("Why act before the machine exists? IR 8547 describes ‘harvest now, decrypt later’: an adversary records encrypted data today and opens it once a quantum computer matures. It also states Mosca’s rule: start moving before X + Y exceeds Z, where X is how long the data must stay secret, Y is how long the move takes, and Z is the time until a code-breaking machine. The post-quantum cryptography page works through all of this, including key sizes; here the point is simply that the ‘need’ is partly defensive. The possibility of a future machine is already changing how security systems are built."),
      ],
    },
    {
      id: "speedups",
      heading: "Exponential versus quadratic: the numbers",
      blocks: [
        p("‘Faster’ can mean very different things. Two kinds of speed-up matter, and the gap between them is the gap between changing what is possible and changing what is convenient."),
        h3("A quadratic speed-up: search"),
        p("Grover’s 1996 abstract uses a phone book of N names in random order. To find one number with a 50% chance, any classical method must check at least N/2 names. His quantum method needs a number of steps that grows like √N; the usual count is about (π/4)√N iterations, where one iteration is one question to the ‘oracle’ (the black box that recognises the right answer) plus a few fixed gates."),
        table(
          ["Items N", "Classical (N/2)", "Quantum (π/4 × √N)", "Ratio"],
          [
            ["10,000", "5,000", "79", "64×"],
            ["1 million", "500,000", "785", "637×"],
            ["1 billion", "500 million", "24,836", "20,000×"],
            ["1 trillion", "500 billion", "785,398", "637,000×"],
          ],
          "Computed. The ratio itself grows as √N: a million times more items gives a thousand times bigger ratio. The next section shows why each quantum step costs far more than a classical one."
        ),
        h3("An exponential speed-up: the best case"),
        p("The strongest speed-ups turn a method whose cost grows like 2ⁿ into one whose cost grows like a power of n. To show how different those are, here is a generic comparison, not any particular algorithm: a problem of size n that costs 2ⁿ steps one way and n³ steps the other, both run at a billion (10⁹) steps per second."),
        table(
          ["Size n", "2ⁿ steps", "n³ steps", "Time for 2ⁿ", "Time for n³"],
          [
            ["20", "1.05 × 10⁶", "8,000", "1 millisecond", "8 microseconds"],
            ["40", "1.10 × 10¹²", "64,000", "18 minutes", "64 microseconds"],
            ["64", "1.84 × 10¹⁹", "262,144", "584 years", "0.26 milliseconds"],
            ["100", "1.27 × 10³⁰", "1,000,000", "4 × 10¹³ years", "1 millisecond"],
          ],
          "Computed, with a year of 365.25 days. This is an illustration of the shape of the difference, not a statement about the real cost of factoring, which the Shor lesson covers."
        ),
        p("At n = 100 the 2ⁿ method takes about 40 trillion years while the n³ method takes a millisecond. Making the classical machine 1,000 times faster barely helps: since 2¹⁰ = 1,024, it only lets you reach n = 110 in the same time. That is why an exponential speed-up changes what is possible at all."),
        callout("Why the distinction matters", "Search and many optimisation methods offer, at best, a quadratic gain. Anyone claiming ‘a million times faster’ for a generic problem should be asked which kind of speed-up they mean, and how long each quantum step takes. The next section shows what that second question does."),
      ],
    },
    {
      id: "overhead",
      heading: "Why a quadratic speed-up can vanish: slow quantum steps",
      blocks: [
        p("A table of step counts hides one thing: a quantum step is not as quick as a classical one. Future large quantum computers will need error correction, which spreads each reliable ‘logical’ qubit over many physical qubits and checks them over and over. Every logical operation then takes many rounds of checking."),
        p("Ryan Babbush and five co-authors studied exactly this in a 2020 paper, ‘Focus beyond quadratic speedups for error-corrected quantum advantage’. I read the full text. For a surface-code machine built from superconducting qubits, they estimate the time for one Toffoli gate (a three-qubit gate that does the heavy lifting in arithmetic) as about 30 × 5.5 × 1 µs ≈ 170 µs: a code distance of about 30, 5.5 rounds of checking per Toffoli, and 1 µs per round including decoding. For the classical side they allow 330 picoseconds per clock cycle, which is one cycle of a 3 GHz processor."),
        math(
          [
            "Quantum time for M calls:  M × t_q",
            "Classical time for the same job:  M² × t_c   (quadratic speed-up)",
            "Break-even when M × t_q = M² × t_c, so  M = t_q ÷ t_c",
            "Running time at break-even:  T = M × t_q = t_q² ÷ t_c",
          ],
          "The break-even rule behind the paper’s tables, written out. A quantum computer that is M times slower per call than a classical one only wins once the classical job needs more than M² calls."
        ),
        example(
          "The most generous case in the paper",
          "Take a tiny quantum subroutine of 100 Toffolis. At 170 µs each, one call takes t_q = 100 × 170 µs = 17 ms.",
          "Give the classical side 100 clock cycles per call: t_c = 100 × 330 ps = 33 ns.",
          "Then M = t_q ÷ t_c = 0.017 ÷ 0.000000033 ≈ 515,000 calls.",
          "Break-even time T = 515,000 × 0.017 s ≈ 8,760 s ≈ 2.4 hours. Only a quantum run longer than 2.4 hours beats a single classical core, and that is against one core, not a whole data centre.",
          "Babbush and colleagues give the same 2.4 hours in their Table I; I reproduced it in NumPy."
        ),
        table(
          ["Case from the paper’s Table I", "Classical cores", "Break-even running time (paper)"],
          [
            ["Smallest useful subroutine (100 Toffolis)", "1", "2.4 hours"],
            ["Smallest useful subroutine (100 Toffolis)", "1,000", "100 days"],
            ["Simulated annealing on 512 variables (440 ms per quantum call, 7 ns per classical update)", "1", "320 days"],
            ["Same simulated annealing case", "1,000", "880 years"],
          ],
          "Values as reported by Babbush and colleagues for a quadratic speed-up. My recomputation with their inputs gives 2.4 hours, 320 days and about 876 years. Adding classical cores raises the bar because the classical side can split the work."
        ),
        math(
          [
            "t_q = 0.017      # seconds per quantum call (100 Toffolis at 170 µs)",
            "t_c = 33e-9      # seconds per classical call (100 cycles at 3 GHz)",
            "M = t_q / t_c    # calls where M quantum calls = M² classical calls in time",
            "T = M * t_q      # break-even running time in seconds",
            "print(f\"M = {M:.3g} calls, T = {T/3600:.2f} hours\")",
          ],
          "Run on 23 December 2026 with Python 3.13 (plain Python, no libraries needed). Printed output: M = 5.15e+05 calls, T = 2.43 hours."
        ),
        p("Their conclusion, from the abstract: quadratic speed-ups will not enable quantum advantage on early generations of fault-tolerant machines unless error correction improves a great deal, even if the logical gate rate rises by more than ten times. They found quartic speed-ups (classical cost growing as the fourth power of the quantum cost) look much more practical. For a beginner the lesson is simple: the bigger the gap in scaling, the more slowness per step it can absorb."),
      ],
    },
    {
      id: "io",
      heading: "The input and output bottleneck",
      blocks: [
        p("There is a quieter limit. A quantum computer reads out only n bits from n qubits in one run, however many amplitudes it was juggling inside. And getting classical data into the machine can itself cost time."),
        example(
          "Why loading big data is not free",
          "Suppose you want a quantum computer to search N = 10⁹ records that sit in an ordinary classical memory.",
          "To make the machine ‘aware’ of the records, the oracle must be able to look them up. If each record has to be written into the quantum machine one at a time, that alone takes about 10⁹ steps, more than the 5 × 10⁸ checks a classical search needs for a 50% chance.",
          "The square-root saving (about 24,836 iterations) only appears if the data are available to the oracle without loading each record. That is my own illustration of the general caveat in the next paragraph."
        ),
        p("Scott Aaronson’s short article ‘Quantum machine learning algorithms: read the fine print’ lists four caveats for the famous HHL method for solving linear equations, and notes that many machine-learning proposals inherit them. First, preparing the input as a quantum state must be fast; if it takes a number of steps that grows as a power of the data size, the speed-up is lost. Second, the machine must be able to apply the needed operation quickly. Third, a measure of how ‘well-behaved’ the equations are, the condition number, must stay small. Fourth, the answer comes out as a quantum state, not a list of numbers: reading one specific entry typically needs many repetitions, which again cancels the gain."),
        p("Some claimed speed-ups have since been matched without a quantum computer. In 2018 Ewin Tang published a classical algorithm for recommendation systems (the ‘people who bought this also liked’ problem). Her abstract says it is only polynomially slower than the quantum algorithm of Kerenidis and Prakash, which had been one of the strongest candidates for an exponential speed-up in quantum machine learning, so that exponential gap does not exist."),
        p("So the best-suited problems have a small input, a small output and a great deal of computing in between. Factoring a 2048-bit number is the model case: 2,048 bits in, two factors out, and an enormous calculation inside. Simulating a molecule is similar: a description of the molecule in, one energy out."),
      ],
    },
    {
      id: "grover-in-practice",
      heading: "Run a search yourself: the speed-up in small",
      blocks: [
        p("Claims about quantum speed-ups are easier to judge after running the smallest example. The widget below runs Grover’s search on four items, labelled by two bits 00, 01, 10 and 11. The oracle is the CZ gate, which flips the sign of item 11 only. Then comes the ‘diffusion’ step (H on both qubits, X on both, CZ, X on both, H on both), which reflects every amplitude about the average. Predict the result first."),
        circuit({
          title: "Grover search over four items, one iteration",
          n: 2,
          cols: [[g.H(0), g.H(1)], [g.CZ(0, 1)], [g.H(0), g.H(1)], [g.X(0), g.X(1)], [g.CZ(0, 1)], [g.X(0), g.X(1)], [g.H(0), g.H(1)]],
          shots: 1024,
          predict: "Four items, with item 11 marked by the CZ oracle. A random guess succeeds 25% of the time. After one oracle call and one diffusion step, how often will you see 11?",
          explain: "11 appears in every shot: my NumPy simulation of this exact circuit gives probability 1 for 11 and 0 for 00, 01 and 10. With four items one iteration turns the state from the even mix straight onto the marked item, so Grover’s method is exact here. Bits are shown with q0 on the right, though for 11 the order does not matter. QuantumAtlas simulation.",
        }),
        p("Now compare with the classical alternative. Checking four items in random order, you find the marked one after 1, 2 or 3 checks, and if the first three fail you know it is the fourth without looking. The average is (1 + 2 + 3 + 3) ÷ 4 = 2.25 checks, against one oracle call for the quantum search. A saving of about a factor of two is exactly the point: at four items the gain is tiny, and it only becomes large for very large searches."),
        p("For N = 1,000,000, the quantum search needs about 785 iterations against 500,000 classical checks, a ratio of about 637. A hundredfold larger search gives a tenfold bigger ratio. And as the previous sections showed, each of those iterations may take milliseconds on an error-corrected machine, so the ratio of steps is not the ratio of time."),
      ],
    },
    {
      id: "shor-small",
      heading: "Factoring in miniature: how the trick works on a small number",
      blocks: [
        p("It is easier to believe that a quantum computer could factor large numbers once you have seen the idea on a small one. Shor’s method has a classical wrapper and a quantum core. The wrapper turns factoring into the problem of finding a period, and the quantum computer finds the period using interference."),
        h3("The wrapper: from factoring to a period"),
        p("To factor N, pick a number a that shares no factor with N. Look at the sequence a, a², a³ … taken modulo N (the remainder after dividing by N). The sequence must eventually return to 1, and the number of steps it takes, r, is called the period. If r is even, then x = a^(r/2) satisfies x² ≡ 1 (mod N), and the greatest common divisors gcd(x − 1, N) and gcd(x + 1, N) are very often the factors you want."),
        example(
          "Factoring 15 with a = 7",
          "The powers of 7 modulo 15 are 7, 4, 13, 1. The sequence returns to 1 after r = 4 steps.",
          "r is even, so take x = 7² = 49, which is 4 modulo 15.",
          "gcd(x − 1, 15) = gcd(3, 15) = 3, and gcd(x + 1, 15) = gcd(5, 15) = 5.",
          "So 15 = 3 × 5, found from the period alone."
        ),
        table(
          ["N", "a", "Powers of a modulo N until 1", "Period r", "Result"],
          [
            ["15", "7", "7, 4, 13, 1", "4", "Factors 3 and 5"],
            ["15", "4", "4, 1", "2", "Factors 3 and 5"],
            ["21", "2", "2, 4, 8, 16, 11, 1", "6", "x = 8: factors 7 and 3"],
            ["21", "4", "4, 16, 1", "3", "Odd period: this choice of a fails, try another"],
            ["21", "5", "5, 4, 20, 16, 17, 1", "6", "x = 5³ ≡ 20 ≡ −1: gives only trivial factors 1 and 21, so try another"],
          ],
          "Computed. The method can fail for an unlucky a (an odd period, or x ≡ −1), so in practice you pick another a and try again."),
        p("Everything so far is easy for a classical computer when N is small, because it can just compute the powers one by one. For a 2048-bit N, the period can be astronomically long, and finding it by listing powers is hopeless. This is where the quantum part comes in."),
        h3("The quantum core: finding the period by interference"),
        p("The quantum computer prepares a superposition over many exponents k, computes a^k mod N into a second register, and then measures that second register. What is left in the first register is a superposition of exponents that all give the same remainder, so they are spaced exactly r apart, like the teeth of a comb. Applying a quantum Fourier transform to a comb with spacing r produces peaks at multiples of M/r, where M is the number of values in the register."),
        example(
          "The peaks for N = 15, a = 7 with a 4-qubit register",
          "The register has M = 16 values. The period is r = 4, so after the second register is measured, the first holds the exponents 3, 7, 11, 15 (say), spaced 4 apart, each with amplitude 1/2.",
          "I applied the 16-point Fourier transform to that comb in NumPy.",
          "The result: probability 0.25 at each of positions 0, 4, 8 and 12, and exactly zero everywhere else.",
          "Those positions are multiples of M/r = 16/4 = 4. Measuring the register gives one of them, and a short classical calculation turns it into the period 4."
        ),
        diagram("period-peaks", "The same idea when the period does not divide the register size: N = 21, a = 2 (period 6) with a 512-value register. Six peaks sit near multiples of 512 ÷ 6 ≈ 85.3, with heights 0.167 and 0.114, and together hold about 79% of the probability; the rest lies just beside them. I recomputed these heights in NumPy."),
        p("That is interference doing real work. For N = 15 the amplitudes at the other 12 positions cancel exactly, and the four that remain reveal the period. For a huge N the same cancelling happens across an enormous number of positions, which is why the machine needs to be large and accurate, and why the factoring estimate runs to hundreds of thousands of noisy qubits."),
        callout("Why classical computers cannot simply copy this step", "A classical computer could in principle compute the same Fourier transform, but it would need to hold and process the whole list of 2ⁿ amplitudes, and the memory table above shows what that costs. The quantum machine holds them in n qubits."),
      ],
    },
    {
      id: "simulate-toy",
      heading: "Simulating nature in miniature: what ‘simulate’ means",
      blocks: [
        p("The simulation case can also be seen in a tiny example. Two magnetic spins interact through the Heisenberg coupling, with energy operator H = σₓσₓ + σᵧσᵧ + σ_zσ_z, where each σ is a 2 × 2 Pauli matrix acting on one spin and the coupling strength is set to 1. The aim is to find the allowed energies. For two spins the operator is a 4 × 4 matrix, and I found its eigenvalues with NumPy."),
        table(
          ["Energy level", "Value (units of the coupling)", "What it is"],
          [["Lowest", "−3", "The singlet state (|01⟩ − |10⟩)/√2, an entangled pair"], ["Next three", "+1, +1, +1", "The three triplet states"]],
          "Computed. The lowest-energy state of two interacting spins is entangled."),
        p("With two spins this is trivial. With n spins the matrix is 2ⁿ × 2ⁿ: for n = 50 a single list of its 2⁵⁰ amplitudes already fills 18 petabytes, as the memory table showed. A quantum simulator would instead use n qubits to stand for the n spins, arrange gates so that they evolve as the model does, and then ask questions about the result. The lowest-energy state of a many-spin system is exactly the kind of question that matters for magnets and, in more complicated forms, for molecules."),
        p("Notice what makes this a good fit: the input is small (a list of which spins interact), the output is small (an energy or a few averages), and the work in between lives in a space that doubles with each spin. That is the profile of problem the checklist below looks for."),
      ],
    },
    {
      id: "noise-era",
      heading: "Where things stand: noisy machines and the gap to the big ones",
      blocks: [
        p("The estimates on this page describe fault-tolerant machines, which use error correction to run long computations reliably. Today’s machines are smaller and noisy. Preskill’s 2018 paper calls this NISQ, for Noisy Intermediate-Scale Quantum, and its abstract says noise in quantum gates will limit the size of circuits that can be run reliably. In his 2021 review he writes that NISQ devices are not very useful yet, that the 2019 Sycamore experiment was a demonstration of quantum supremacy rather than a useful application, and that fault-tolerant machines might still be a few decades away."),
        example(
          "Why noise limits circuit length",
          "Suppose, as an illustration, that every gate fails independently with probability 1%, so it works with probability 0.99.",
          "A 100-gate circuit then runs without any error with probability 0.99¹⁰⁰ ≈ 0.366, about 37%.",
          "A 1,000-gate circuit: 0.99¹⁰⁰⁰ ≈ 0.00004, about 4 in 100,000.",
          "At 0.1% error, the figure Gidney assumes, 1,000 gates succeed with probability 0.999¹⁰⁰⁰ ≈ 0.368. Lower error buys longer circuits, but Gidney’s factoring run lasts up to a week at one surface-code cycle per microsecond: 604,800 seconds × 10⁶ ≈ 6 × 10¹¹ cycles. Only error correction can keep a computation alive that long."
        ),
        table(
          ["Kind of machine", "What it can do", "What limits it"],
          [
            ["Today’s noisy devices", "Short circuits; physics experiments; learning", "Errors accumulate, as the example shows"],
            ["Future fault-tolerant machines", "Long algorithms such as factoring, if built", "Needs many physical qubits per logical qubit: under a million for RSA-2048 by Gidney’s 2025 estimate, and over 100,000 for high-impact chemistry by Preskill’s"],
          ],
          "The gap between the two rows is the central engineering challenge."),
        p("This is why claims about quantum computers need a date and a context. A statement that is true about a future fault-tolerant machine (it could factor large numbers) is not a statement about a machine that exists now, and a statement about a noisy device on a carefully chosen task is not a statement about useful work in general."),
      ],
    },
    {
      id: "claim-test",
      heading: "A checklist for any ‘we need quantum computers’ claim",
      blocks: [
        p("This page’s honest message is that quantum computers are needed for a short list of problems, and not for most of computing. Six questions, using the numbers above, sort a claim into ‘plausible’, ‘unproven’ or ‘wrong’."),
        ol(
          "Is there a known quantum algorithm for this problem, with a proven or well-argued speed-up? If not, a claim of speed-up is a hope, not a result.",
          "What kind of speed-up is it? Quadratic gains need very large problems and, by Babbush and colleagues’ estimates, long running times before they win. Exponential gains are rare and tied to special structure.",
          "Does the data have to be loaded, or the answer read out in full? If so, Aaronson’s caveats may erase the gain.",
          "What does the best classical method do? A fair claim compares with the best known classical method on the same task, not a slow one. Tang’s result shows a claimed exponential gap can close.",
          "How big a machine is needed, and does it exist? A speed-up that needs hundreds of thousands of error-corrected qubits is a statement about the future.",
          "Is the task useful, or designed to be hard for classical machines but of no other use? Both are legitimate science, but they support different conclusions."
        ),
        h3("Three common claims, tested"),
        ul(
          "‘Quantum computers will break all encryption.’ Partly true. Shor’s method threatens RSA and elliptic curves, which NIST lists as quantum-vulnerable; NIST says symmetric ciphers such as AES are significantly less vulnerable. Replacement standards already exist.",
          "‘Quantum computers will make all searches instant.’ False. Grover’s gain is quadratic, only for unstructured search, and the overhead section shows it may need hours to centuries of running to pay off.",
          "‘Quantum computers will simulate molecules.’ Plausible and actively studied, but Preskill’s own summary is that today’s devices are not very useful yet; the chemistry page gives the details."
        ),
        h3("A worked example of the arithmetic"),
        p("Suppose a company claims that a quantum search will cut a 10-hour classical job to seconds. A classical job of 10 hours at a billion checks per second does 10 × 3,600 × 10⁹ = 3.6 × 10¹³ checks. Grover would need about (π/4)√(3.6 × 10¹³) ≈ 4.7 million iterations. If each iteration took a microsecond, that would be under 5 seconds; at a millisecond it is about 79 minutes; at one second it is 54 days. Since Babbush and colleagues put a single error-corrected Toffoli at about 170 µs, and one iteration over a large list needs many Toffolis, the millisecond-or-worse cases are the realistic ones. The claim hinges on a number it never mentions."),
        h3("What else people hope for"),
        ul(
          "Optimisation (scheduling, routing, portfolios). Preskill writes that quantum computers are not expected to find exact solutions to the hardest such problems efficiently; heuristic methods are being tried, and the finance page reviews them.",
          "Machine learning. Proposals exist, but most face the loading and readout caveats above, and some have been matched classically.",
          "Quantum communication and sensing. These are not computers, though they use the same physics; the quantum internet and quantum sensing pages cover them.",
          "Algorithms nobody has found yet. Shor’s paper came about 14 years after Feynman’s 1981 talk (1995 − 1981), and Grover’s less than a year after that (May 1996), so the list has grown before and may grow again."
        ),
      ],
    },
    {
      id: "summary",
      heading: "Summary, word list and where to go next",
      blocks: [
        table(
          ["Reason", "Strength of the argument", "Key number from this page"],
          [
            ["Simulate quantum systems", "Natural (Feynman 1981), but needs machines that do not yet exist at scale", "2⁵⁰ amplitudes = 18 petabytes naive; over 100,000 physical qubits for high-impact chemistry (Preskill)"],
            ["Factoring (Shor)", "Proven polynomial-time algorithm; large machine needed", "Under 1 million noisy qubits, under a week (Gidney 2025)"],
            ["Search (Grover)", "Proven, but only quadratic", "N = 10⁶: 785 steps vs 500,000; break-even at least 2.4 hours (Babbush et al.)"],
            ["Everything else", "No known benefit", "–"],
          ],
          "The page in one table."
        ),
        table(
          ["Term", "Plain meaning"],
          [
            ["Speed-up", "How much faster a method is than the best alternative as the problem grows"],
            ["Exponential speed-up", "A cost that grows like 2ⁿ replaced by one that grows like a power of n"],
            ["Quadratic speed-up", "A cost N replaced by √N"],
            ["Oracle", "A black box that answers whether a candidate is the one you want"],
            ["Period", "The number of steps after which a repeating sequence returns to its start"],
            ["Toffoli gate", "A three-qubit gate that flips one qubit only when the other two are 1; the costly step in error-corrected arithmetic"],
            ["Fault-tolerant", "Using error correction so long computations run reliably"],
            ["NISQ", "Noisy Intermediate-Scale Quantum: today’s machines without full error correction"],
            ["Post-quantum cryptography", "Encryption designed to resist quantum attacks while still running on ordinary machines"],
          ],
          "Terms used on this page."),
        ul(
          "For the algorithms in depth: the Shor’s algorithm and Grover’s algorithm lessons.",
          "For the security side: the post-quantum cryptography page.",
          "For chemistry and medicine, and for finance: the two application pages in this level.",
          "For hardware and error correction: the quantum error correction lesson.",
          "For a list of popular claims checked one by one: the myths page."
        ),
      ],
    },
    {
      id: "faq",
      heading: "Questions people ask",
      blocks: [
        h3("Will quantum computers replace classical computers?"),
        p("Nothing on this page points that way. The known gains are for a short list of tasks, and the last row of the first table is most of what computers do. The page on whether quantum computers will replace classical ones goes into this."),
        h3("Is it true they try every answer at once?"),
        p("No. A measurement gives one random result. Any advantage comes from designing the interference, as the four-item search and the Fourier peaks above show."),
        h3("When will they break encryption?"),
        p("I do not know, and neither does anyone else. The 2025 estimate says what size of machine would be needed. NIST has already approved replacement standards and set 2030 and 2035 dates, so the sensible response is to migrate, not to wait."),
        h3("Is a quadratic speed-up worth it?"),
        p("Sometimes, for very large and very long jobs. A 637-fold reduction in steps for a million items looks large, but at about 170 µs per error-corrected Toffoli against 330 ps per classical cycle, Babbush and colleagues find break-even running times from hours to centuries."),
        h3("Why not just build faster classical computers?"),
        p("We do, and they keep improving. But for a problem whose cost grows as 2ⁿ, a machine 1,000 times faster only adds about 10 to the size you can handle, since 2¹⁰ = 1,024."),
      ],
    },
    {
      id: "problems",
      heading: "Practice problems",
      blocks: [
        p("Each answer shows the arithmetic. All numbers were checked in NumPy."),
        check(
          ["1. A search over 10⁸ items. About how many Grover iterations, and how many classical checks for a 50% chance?", "Grover: (π/4)√10⁸ = 0.7854 × 10,000 ≈ 7,854 iterations. Classical: N/2 = 5 × 10⁷ checks. The ratio is about 6,366."],
          ["2. If a classical computer becomes 1,000 times faster, how much larger a problem of cost 2ⁿ can it solve in the same time?", "About 10 more units of n, since 2¹⁰ = 1,024 ≈ 1,000."],
          ["3. Gidney and Ekerå’s 2019 estimate was 20 million qubits and 8 hours; Gidney’s 2025 estimate is under 1 million qubits and under a week. By what factors did each change?", "Qubits: 20,000,000 ÷ 1,000,000 = 20, so a fall of at least 20 times. Time: a week is 168 hours, and 168 ÷ 8 = 21, so a rise of up to 21 times."],
          ["4. Using Babbush and colleagues’ inputs, what is the break-even time for a quantum call of 17 ms against a classical call of 33 ns, with a quadratic speed-up?", "M = 0.017 ÷ 33 × 10⁻⁹ ≈ 515,000 calls. T = M × 0.017 s ≈ 8,760 s ≈ 2.4 hours."],
          ["5. In question 4, what happens if the quantum call got 10 times faster (1.7 ms)?", "T = t_q² ÷ t_c, so it shrinks by 10² = 100: about 2.4 hours ÷ 100 ≈ 88 seconds. Speeding up the quantum step pays off twice."],
          ["6. Why is ‘a million times faster’ a vague claim?", "It does not say whether the speed-up is exponential or quadratic, which problem, which classical method it is compared with, how long each quantum step takes, or the size of the machine needed."],
          ["7. Factor 21 using a = 2. (The powers of 2 modulo 21 are 2, 4, 8, 16, 11, 1.)", "The period is r = 6. x = 2³ = 8. gcd(7, 21) = 7 and gcd(9, 21) = 3, so 21 = 3 × 7."],
          ["8. For N = 15 and a = 4, find the period and the factors.", "Powers of 4 modulo 15: 4, 1, so r = 2. x = 4¹ = 4. gcd(3, 15) = 3 and gcd(5, 15) = 5."],
          ["9. Why does the Fourier step for r = 4 and a 16-value register give peaks at 0, 4, 8 and 12?", "Peaks fall at multiples of M/r = 16/4 = 4, and each of the four holds probability 1/4 = 0.25."],
          ["10. Using Mosca’s rule as NIST IR 8547 states it, is there a problem for data that must stay secret 20 years, with a 4-year migration and a machine assumed (as an illustration) 25 years away?", "X + Y = 20 + 4 = 24, which is less than Z = 25, so just barely no problem. If Z were 23, it would be a problem, so a small change in an unknown number flips the answer."],
          ["11. With 1% error per gate, what is the chance a 100-gate circuit runs without error, assuming independent errors?", "0.99¹⁰⁰ ≈ 0.366, about 37%."],
          ["12. Why does loading data affect a Grover speed-up?", "If every record must be written in one at a time, loading costs about N steps, which is more than the N/2 classical checks and far more than the √N saving. Aaronson’s first caveat makes the same point for HHL-style methods."],
        ),
      ],
    },
  ],
  refs: [
    { title: "Quantum computing 40 years later", url: "https://arxiv.org/pdf/2106.10522", publisher: "John Preskill (arXiv:2106.10522, 2021, revised 2023)", note: "Opened 23 December 2026. Full text read: Feynman’s May 1981 talk ‘Simulating physics with computers’, his aim that simulation size scale with the system, the ‘Nature isn’t classical’ quote; exponential classical cost for the hardest instances; chemistry, nitrogen fixation and energy storage as applications; more than 100,000 physical qubits at 0.1% error for high-impact chemistry; NISQ ‘not very useful yet’; Sycamore as a supremacy demonstration; Grover quadratic; NP-hard optimisation; fault tolerance possibly a few decades away." },
    { title: "Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer", url: "https://arxiv.org/abs/quant-ph/9508027", publisher: "Peter W. Shor (arXiv:quant-ph/9508027, 1995; SIAM J. Comput.)", note: "Opened 23 December 2026. Abstract page: submitted 31 August 1995; factoring and discrete logarithms ‘generally thought to be hard’ classically and used in proposed cryptosystems; quantum algorithms with running time polynomial in the input size." },
    { title: "A fast quantum mechanical algorithm for database search", url: "https://arxiv.org/abs/quant-ph/9605043", publisher: "Lov K. Grover (arXiv:quant-ph/9605043, 1996)", note: "Opened 23 December 2026. Abstract page: submitted 31 May 1996; phone-book example where a classical method must check at least N/2 names for a 50% chance; O(√N) quantum steps; within a small constant factor of the fastest possible quantum algorithm." },
    { title: "How to factor 2048 bit RSA integers with less than a million noisy qubits", url: "https://arxiv.org/abs/2505.15917", publisher: "Craig Gidney (arXiv:2505.15917, 2025)", note: "Opened 23 December 2026. Abstract page: submitted 21 May 2025; under a million noisy qubits and under a week; Gidney and Ekerå 2019 estimate of 20 million noisy qubits and eight hours; same assumptions (square grid, nearest-neighbour, 0.1% gate error, 1 µs cycle, 10 µs reaction time)." },
    { title: "Focus beyond quadratic speedups for error-corrected quantum advantage", url: "https://arxiv.org/pdf/2011.04149", publisher: "Ryan Babbush, Jarrod McClean, Michael Newman, Craig Gidney, Sergio Boixo, Hartmut Neven (arXiv:2011.04149, 2020; revised 2021)", note: "Opened 23 December 2026. Full text read: Toffoli time ≈ 30 × 5.5 × 1 µs ≈ 170 µs; 330 ps per classical cycle at 3 GHz; Table I break-even times for a quadratic speed-up (2.4 hours and 100 days for the 100-Toffoli case with 1 and 1,000 cores; 320 days and 880 years for simulated annealing on 512 variables); abstract’s conclusion that quadratic speed-ups will not give advantage on early fault-tolerant devices, while quartic ones look more practical." },
    { title: "Quantum Computing in the NISQ era and beyond", url: "https://arxiv.org/abs/1801.00862", publisher: "John Preskill (arXiv:1801.00862; Quantum 2, 79, 2018)", note: "Opened 23 December 2026. Abstract page: the name Noisy Intermediate-Scale Quantum (NISQ); 50–100 qubit machines; noise in gates limits the size of circuits that can be run reliably." },
    { title: "Quantum Machine Learning Algorithms: Read the Fine Print", url: "https://scottaaronson.com/papers/qml.pdf", publisher: "Scott Aaronson (author’s PDF)", note: "Opened 23 December 2026. Full text read: the four caveats for the HHL algorithm (fast input-state preparation, fast application of the operator, small condition number, limited readout of the output state) and that machine-learning algorithms built on it inherit them." },
    { title: "A quantum-inspired classical algorithm for recommendation systems", url: "https://arxiv.org/abs/1807.04271v3", publisher: "Ewin Tang (arXiv:1807.04271, 2018; STOC 2019)", note: "Opened 23 December 2026. Abstract page: classical algorithm only polynomially slower than the Kerenidis–Prakash quantum recommendation algorithm, which had been a strong candidate for an exponential quantum speed-up, so that algorithm gives no exponential speed-up." },
    { title: "Post-quantum cryptography: FIPS approved", url: "https://csrc.nist.gov/news/2024/postquantum-cryptography-fips-approved", publisher: "NIST Computer Security Resource Center, August 13, 2024", note: "Opened 23 December 2026. Approval by the Secretary of Commerce of FIPS 203 (from CRYSTALS-KYBER), FIPS 204 (from CRYSTALS-Dilithium) and FIPS 205 (from SPHINCS+), described as designed to resist future attacks by quantum computers." },
    { title: "Transition to Post-Quantum Cryptography Standards (NIST IR 8547)", url: "https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf", publisher: "NIST, October 2026", note: "Opened 23 December 2026. Harvest-now-decrypt-later description; Mosca’s rule with X, Y and Z; RSA, ECDSA and EdDSA among quantum-vulnerable algorithms; quantum-vulnerable signatures deprecated after 2030 and disallowed after 2035; symmetric standards such as AES significantly less vulnerable, with no expected transition away from them." },
  ],
};
