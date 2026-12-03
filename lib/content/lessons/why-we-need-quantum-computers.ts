import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check } from "../lessonBuild";
import { C } from "../circuits";

export const whyNeedQcLesson: Lesson = {
  slug: "why-we-need-quantum-computers",
  level: 9,
  levelTitle: "Plain-English Explainers",
  title: "Why We Need Quantum Computers",
  seoTitle: "Why Do We Need Quantum Computers? What They Can Do, What They Can't, and Which Problems Really Benefit",
  description:
    "Why quantum computers are being built, explained honestly: three kinds of problems where they may help (simulating nature, factoring, search), the difference between exponential and quadratic speed-ups with real numbers, what they cannot do, and how to judge a ‘quantum advantage’ claim.",
  intro: [
    "Nobody needs a quantum computer to read email, run a spreadsheet or play a game. The honest answer to ‘why do we need quantum computers?’ is that there is a narrow but important set of problems where the best known classical methods become impossibly slow, and where the rules of quantum mechanics suggest a better route. This page sorts those problems from the hype.",
    "The previous page explained how the machine works: amplitudes, gates and interference. This one explains what that buys you. It separates three kinds of benefit (a huge speed-up, a modest speed-up, and none), puts numbers on the difference, and ends with questions to ask whenever you read a claim that a quantum computer has done something remarkable.",
    "The figures for how big a machine would have to be come from a paper I opened. The statement about security standards is from NIST’s announcement, also opened. Everything else that I did not look up is marked as background.",
  ],
  youWillLearn: [
    "The three categories of problem where quantum computers are expected to matter.",
    "Why simulating nature is the original motivation, and what that means for chemistry and materials.",
    "How a factoring machine would threaten today’s encryption, and what the response has been.",
    "The difference between exponential and quadratic speed-ups, with computed numbers.",
    "Why loading data and reading answers limit the benefit.",
    "A checklist for judging whether a problem, or a headline, is likely to benefit.",
  ],
  prerequisites: [{ slug: "how-a-quantum-computer-works", title: "How a Quantum Computer Works" }],
  next: [
    { slug: "cost-of-a-quantum-computer", title: "How Much Does a Quantum Computer Cost?" },
    { slug: "shors-algorithm", title: "Shor’s Algorithm" },
    { slug: "grovers-algorithm", title: "Grover’s Algorithm" },
  ],
  checkedOn: "December 2, 2026",
  refsNote:
    "I opened the abstract of Craig Gidney’s 2025 paper on factoring RSA-2048 (the qubit and runtime estimates) and the NIST announcement of August 13, 2024 that approved the first three post-quantum standards (FIPS 203, 204 and 205). The scaling tables are my own arithmetic. Statements about what simulation could be used for, the history of the ideas, and the classification of speed-ups are standard background that I did not look up for this page; each is marked in the text.",
  sections: [
    {
      id: "honest",
      heading: "The honest starting point",
      blocks: [
        p("A quantum computer is a specialist. The right comparison is with a graphics card or a telescope: a very powerful tool for particular jobs, useless for others. If you hear that quantum computers will ‘replace’ classical ones, or that they solve every problem by trying all answers at once, the previous page should have made you sceptical."),
        p("What is true is that quantum mechanics offers a new way of computing, and that for a few well-understood problems the new way is dramatically better on paper. Three groups are worth separating, because they have different strengths of evidence."),
        table(
          ["Group", "Example problem", "How large is the expected advantage?", "How solid is the argument?"],
          [
            ["Simulating quantum systems", "The energy levels of a molecule or material", "Potentially very large (the cost of the classical method grows exponentially with size)", "Natural fit: the machine is quantum, like the thing simulated (background reasoning, usually credited to Feynman)"],
            ["Factoring and related maths", "Finding the prime factors of a huge number", "Very large: a polynomial-time quantum method (Shor) against the best known classical methods", "A proven algorithm, but it needs a large error-corrected machine"],
            ["Search and some optimisation", "Finding one item in an unsorted list", "Moderate: a square-root speed-up", "Proven to be the best possible quantum speed-up for unstructured search (background)"],
            ["Most everyday computing", "Spreadsheets, web pages, video", "None expected", "No known quantum benefit"],
          ],
          "A rough sorting. The first three rows are the reason quantum computers are being built. The last row is the majority of what computers do."
        ),
      ],
    },
    {
      id: "nature",
      heading: "Reason one: nature is quantum, and classical machines struggle to copy it",
      blocks: [
        p("Molecules, metals, magnets and the chemical reactions in a battery or a catalyst are governed by quantum mechanics. To predict their behaviour exactly, you must keep track of the quantum state of all the electrons, and the number of amplitudes needed grows as 2ⁿ for n two-level pieces. The previous page tabulated what that does to memory: 18 petabytes at 50 pieces, and more numbers than there are atoms in the universe at about 300."),
        table(
          ["Quantum pieces n", "Amplitudes to store, 2ⁿ", "Naive memory at 16 bytes each"],
          [["30", "1.07 × 10⁹", "17 gigabytes"], ["40", "1.10 × 10¹²", "17.6 terabytes"], ["50", "1.13 × 10¹⁵", "18 petabytes"]],
          "Repeated from the previous page. Each added piece doubles the cost."
        ),
        p("Classical chemistry does not stand still. Clever approximations handle many molecules well, and I do not claim that quantum computers are needed for them. The argument is about the cases where the electrons interact strongly enough that approximations are unreliable. For those, the quantum computer stores the state in its own qubits, so that n qubits take n units of hardware rather than 2ⁿ numbers (background reasoning)."),
        callout("What would be gained", "If a machine can reliably predict the energies and reaction paths of new molecules, it could help in the design of catalysts, batteries and drugs (the commonly stated applications, which I give as background). Whether and when machines will do this better than the best classical methods is an active question, and I do not claim a result."),
      ],
    },
    {
      id: "factoring",
      heading: "Reason two: factoring, and why it matters for security",
      blocks: [
        p("Much of today’s public-key cryptography (the systems that protect online banking and secure websites) rests on the belief that factoring a very large number into primes, or solving a related problem, is infeasible. Multiplying two large primes is easy. Recovering them from the product, when the product has hundreds of digits, is believed to be hopeless for classical computers (background)."),
        p("In 1994 Peter Shor showed that a quantum computer could do it efficiently (background, covered in the Shor’s algorithm lesson). Efficiently here means that the number of steps grows as a modest power of the number of digits, not exponentially. The catch is the size of machine required."),
        example(
          "How big a machine, according to a recent estimate",
          "Craig Gidney’s 2025 paper, whose abstract I opened, estimates the resources to factor a 2048-bit RSA number.",
          "The answer: less than a million noisy qubits, running for less than a week.",
          "His 2019 estimate for the same task had been 20 million noisy qubits and about 8 hours, so the qubit count fell by a factor of at least 20 and the time rose by a factor of up to about 21 (a week is 168 hours, against 8; my arithmetic from the stated bounds).",
          "The assumptions: a square grid of qubits with nearest-neighbour connections, a uniform gate error of 0.1%, a surface-code cycle time of 1 microsecond and a control reaction time of 10 microseconds.",
          "These are estimates on paper under stated assumptions. They do not say that such a machine exists, or when it will."
        ),
        p("The response has already started. On August 13, 2024, NIST announced that the Secretary of Commerce had approved three Federal Information Processing Standards for post-quantum cryptography: FIPS 203 (a module-lattice key-encapsulation mechanism, derived from CRYSTALS-Kyber), FIPS 204 (a module-lattice digital signature standard, derived from CRYSTALS-Dilithium) and FIPS 205 (a stateless hash-based signature standard, derived from SPHINCS+). NIST describes them as designed to resist future attacks by quantum computers."),
        p("So this is a case where the ‘need’ is partly defensive: the possibility of a future machine is already changing what security systems are built, years before one exists. The cryptography lesson covers this in depth."),
      ],
    },
    {
      id: "speedups",
      heading: "Exponential versus quadratic: the numbers",
      blocks: [
        p("‘Faster’ can mean very different things. Two kinds of speed-up matter, and the difference between them is the difference between a revolution and a useful trick."),
        h3("A quadratic speed-up: search"),
        p("To find one marked item among N, a classical computer needs about N/2 checks on average, and no classical method can do better without extra structure. A quantum computer using Grover’s method needs about (π/4)√N. The square root is a big saving for large N, but not an astronomical one."),
        table(
          ["Items N", "Classical (average N/2)", "Quantum (π/4 × √N)", "Ratio"],
          [
            ["10,000", "5,000", "78", "64×"],
            ["1 million", "500,000", "785", "637×"],
            ["1 billion", "500 million", "24,836", "20,000×"],
            ["1 trillion", "500 billion", "785,398", "637,000×"],
          ],
          "Computed. The ratio grows as √N, so it is large but each quantum step is also far slower and costlier than a classical one (background), and that matters for the practical comparison."
        ),
        h3("An exponential speed-up: the best case"),
        p("The strongest speed-ups turn a method whose cost grows like 2ⁿ into one whose cost grows like a power of n. To show how different those are, here is a generic comparison (not any particular algorithm): a problem of size n that costs 2ⁿ steps classically and n³ steps on a hypothetical quantum method."),
        table(
          ["Size n", "2ⁿ steps", "n³ steps", "Time for 2ⁿ at 10⁹ steps/s", "Time for n³ at 10⁹ steps/s"],
          [
            ["20", "1.05 × 10⁶", "8,000", "1 millisecond", "8 microseconds"],
            ["40", "1.10 × 10¹²", "64,000", "18 minutes", "64 microseconds"],
            ["64", "1.84 × 10¹⁹", "262,144", "584 years", "0.26 milliseconds"],
            ["100", "1.27 × 10³⁰", "1,000,000", "4 × 10¹³ years", "1 millisecond"],
          ],
          "Computed. The real classical algorithm for factoring is faster than 2ⁿ (it is sub-exponential, as background), so this table illustrates the shape of the difference and is not a claim about factoring itself."
        ),
        p("At n = 100, the exponential method takes about 40 trillion years, several thousand times the age of the universe, while the polynomial method takes a millisecond. This is why an exponential speed-up changes what is possible, and a quadratic one only changes what is convenient."),
        callout("Why the distinction matters", "Search and many optimisation methods offer, at best, a quadratic gain. Whether that survives the overhead of running on a slow, error-corrected machine is unsettled, and anyone claiming ‘a million times faster’ for a generic problem should be asked which kind of speed-up they mean."),
      ],
    },
    {
      id: "io",
      heading: "The input and output bottleneck",
      blocks: [
        p("There is a quieter limit. A quantum computer reads out only n bits from n qubits, in one run, however many amplitudes it was juggling inside. And getting classical data into the machine can itself cost time."),
        example(
          "Why loading big data is not free",
          "Suppose you want a quantum computer to search a database of N = 10⁹ records, and the records are stored in an ordinary classical memory.",
          "To make the machine ‘aware’ of the records, the oracle must be able to look them up. If each record has to be written into the quantum machine individually, that takes about 10⁹ steps, no better than the 5 × 10⁸ average classical checks.",
          "The square-root saving (24,836 steps) only appears if the data are available to the oracle in a form that does not require loading each record, which is a hard and active research question (background)."
        ),
        p("So the best-suited problems are those with a small input and a small output and a great deal of computing in between, like factoring a number (a few thousand bits in, a few thousand bits out, with an enormous calculation inside) or simulating a molecule (a description of the molecule in, one energy out)."),
      ],
    },
    {
      id: "test",
      heading: "A checklist for judging a problem or a headline",
      blocks: [
        ol(
          "Does the problem have a known quantum algorithm with a proven or well-argued speed-up, not just ‘it might be faster’?",
          "Is the speed-up exponential, quadratic, or unknown? For quadratic, is the overhead of a quantum machine likely to cancel it?",
          "How big is the input, and can it be loaded without a cost that eats the gain?",
          "How many qubits, and how good, would be needed? The factoring estimate above is an example of the kind of number you should expect to be given.",
          "What is the comparison? A fair claim compares with the best known classical method on the same task, not with a slow or naive one.",
          "Is the result about a useful problem, or a task designed to be hard for classical machines but with no use? Both are legitimate science, but they support different conclusions."
        ),
        p("These questions will not make you an expert, but they will let you tell a careful claim from a loose one. Many headlines fail on the second and fifth."),
      ],
    },
    {
      id: "else",
      heading: "What else people hope for",
      blocks: [
        ul(
          "Optimisation (scheduling, routing, portfolios). Some methods, such as variational and annealing approaches, are being tried. The evidence for a general advantage is not settled, and I do not claim one (background).",
          "Machine learning. Proposals exist, but they often depend on the loading problem above.",
          "Quantum communication and sensing. These are not computers, but they use the same physics, and some (like quantum key distribution) are already used in trials (background).",
          "New algorithms nobody has found yet. Many of the known quantum algorithms were discovered decades after the first proposals for quantum computing, so the list is likely to change."
        ),
        p("This is a field where the honest summary is: a few strong reasons, many open questions, and a long road. That is also why this site tracks both the physics and the status of the hardware."),
      ],
    },
    {
      id: "grover-in-practice",
      heading: "Run a search yourself: the speed-up in small",
      blocks: [
        p("Claims about quantum speed-ups are easier to judge after running the smallest example. The widget below runs Grover's search on four items, where one iteration finds the marked item with certainty. Predict the result first. Then compare with the classical alternative: checking items one at a time, a classical computer needs on average 2 or 2.5 checks for four items, and a quantum search needs one iteration, which is one oracle call. That is a saving of about a factor of two, which is exactly the point. At four items the saving is tiny, and it only becomes large for very large searches."),
        C.grover2q,
        p("For N items, the quantum search needs about (π/4)√N iterations and the classical search needs about N/2 checks on average. For N = 1,000,000 that is about 785 iterations against 500,000 checks, a ratio of roughly 640. The ratio grows like √N, so a hundredfold larger search gives a tenfold bigger advantage. Because each quantum iteration is much slower than a classical check on real hardware, the break-even point is at a large N, as the cost section of the Grover lesson explains."),
      ],
    },
    {
      id: "claim-test",
      heading: "A five-question test for any 'we need quantum computers' claim",
      blocks: [
        p("This lesson's honest message is that quantum computers are needed for a short list of problems, and not for most of computing. A short test, using the numbers from this lesson and the Grover and Shor lessons, helps sort a claim into 'plausible', 'unproven' or 'wrong'."),
        ol(
          "Is there a known quantum algorithm for this problem? If not, a claim of speed-up is a hope, not a result.",
          "What kind of speed-up is it? Quadratic gains (Grover) need very large problems to matter. Superpolynomial gains (Shor) are rare and tied to special structure.",
          "Does the data have to be loaded? If the input is a large classical dataset, loading cost may erase the gain, as the QML lesson shows.",
          "What does the best classical method do? Many 'impossible' problems have strong classical heuristics, and some claimed speed-ups have been matched classically.",
          "How big a machine is needed, and does it exist? A speed-up that needs millions of error-corrected qubits is a statement about the future, not about today's hardware.",
        ),
        p("Apply the test to three common claims. 'Quantum computers will break all encryption': partly true for RSA and elliptic curves (Shor), false for AES with long keys (Grover only halves the key length in bits). 'Quantum computers will make all searches instant': false, the gain is quadratic and only for unstructured search. 'Quantum computers will simulate molecules': plausible and an active research area, but not yet shown to beat the best classical methods on useful problems. Each answer comes from checking the claim against the test."),
        h3("A worked example of the arithmetic"),
        p("Suppose a company claims that a quantum search will cut a 10-hour classical job to seconds. Check it. A classical job of 10 hours at one billion checks per second does 3.6 × 10¹³ checks. Grover would need about (π/4)√(3.6 × 10¹³) ≈ 4.7 million iterations. If each iteration takes a microsecond, that is under 5 seconds; if each takes a millisecond on an error-corrected machine, it is about 79 minutes; if each takes one second, it is 54 days. So the claim hinges on the iteration time, which the claim never mentions. This is my own arithmetic, and it shows how a number can look impressive or poor depending on one omitted assumption."),
      ],
    },
    {
      id: "shor-small",
      heading: "Factoring in miniature: how the trick works on a small number",
      blocks: [
        p("It is easier to believe that a quantum computer could factor large numbers once you have seen the idea on a small one. The method, due to Shor, has a classical wrapper and a quantum core. The wrapper turns factoring into the problem of finding a period, and the quantum computer finds the period using interference."),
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
            ["21", "5", "5, 4, 20, 16, 17, 1", "6", "x = 5³ = 20 ≡ −1: gives only trivial factors 1 and 21, so try another"],
          ],
          "Computed. The method can fail for an unlucky a (an odd period, or x ≡ −1), but a random choice succeeds with decent probability, so a few tries suffice."),
        p("Everything so far is easy for a classical computer when N is small, because it can just compute the powers one by one. For a 2048-bit N, the period can be astronomically long, and finding it by listing powers is hopeless. This is where the quantum part comes in."),
        h3("The quantum core: finding the period by interference"),
        p("The quantum computer prepares a superposition over many exponents k, computes a^k mod N into a second register, and then measures that second register. What is left in the first register is a superposition of exponents that all give the same remainder, and so they are spaced exactly r apart, like the teeth of a comb. Applying a quantum Fourier transform to a comb with spacing r produces peaks at multiples of M/r, where M is the number of values in the register."),
        example(
          "The peaks for N = 15, a = 7 with a 4-qubit register",
          "The register has M = 16 values. The period is r = 4, so after the second register is measured, the first holds the exponents 3, 7, 11, 15 (say), spaced 4 apart, each with equal amplitude.",
          "I applied the 16-point Fourier transform to that comb.",
          "The result: probability 0.25 at each of positions 0, 4, 8 and 12, and exactly zero everywhere else.",
          "Those positions are multiples of M/r = 16/4 = 4. Measuring the register gives one of them, and a short classical calculation turns it into the period 4."
        ),
        p("That is interference doing real work: the amplitudes at all the other 12 positions cancel exactly, and the four that remain reveal the period. For a huge N the same cancelling happens across an enormous number of positions, which is why the machine needs to be large and accurate, and why the factoring estimate of under a million noisy qubits looks the way it does."),
        callout("Why classical computers cannot do this part", "A classical computer could in principle compute the same Fourier transform, but it would need to hold and process the whole list of 2ⁿ amplitudes, and the cost grows exponentially with the number of digits. The quantum machine holds them in n qubits."),
      ],
    },
    {
      id: "simulate-toy",
      heading: "Simulating nature in miniature: what ‘simulate’ means",
      blocks: [
        p("The simulation case can also be seen in a tiny example. Two magnetic spins interact through the Heisenberg coupling, with energy operator H = σₓσₓ + σᵧσᵧ + σ_zσ_z (a standard model, with the coupling strength set to 1). The aim is to find the allowed energies. For two spins the operator is a 4×4 matrix, and I found its eigenvalues with numpy."),
        table(
          ["Energy level", "Value (units of the coupling)", "What it is"],
          [["Lowest", "−3", "The singlet state, an entangled pair"], ["Next three", "+1, +1, +1", "The triplet states"]],
          "Computed. The lowest-energy state of two interacting spins is entangled."),
        p("With two spins this is trivial. With n spins the matrix is 2ⁿ × 2ⁿ, so the cost of exact classical methods grows exponentially, as the memory table showed. A quantum simulator would instead use n qubits to stand for the n spins and arrange gates so that they evolve as the model does, and then ask questions about the result. The lowest-energy state of a many-spin system is exactly the kind of question that matters for magnets and, in more complicated forms, for molecules."),
        p("Notice what makes this a good fit: the input is small (a description of the interactions), the output is small (an energy or a few correlations), and the work in between lives in a space that doubles with each spin. That is the profile of problem the checklist above describes."),
      ],
    },
    {
      id: "noise-era",
      heading: "Where things stand: noisy machines and the gap to the big ones",
      blocks: [
        p("The estimates in this page describe fault-tolerant machines, which use error correction to run long computations reliably. Today’s machines are noisy and small, sometimes called noisy intermediate-scale devices (the term, usually credited to Preskill, is background). They can run short circuits, and a large part of current research asks whether any useful task can be done on them without error correction."),
        table(
          ["Kind of machine", "What it can do", "What limits it"],
          [
            ["Today’s noisy devices", "Short circuits with limited depth; experiments; learning", "Errors accumulate: with 1% gate error a 100-gate circuit succeeds about 37% of the time (computed on the cost page)"],
            ["Future fault-tolerant machines", "Long algorithms such as factoring, if built", "Needs very many physical qubits per logical qubit; the 2025 estimate is under a million noisy qubits for RSA-2048"],
          ],
          "The gap between the two is the central engineering challenge."),
        p("This is why claims about quantum computers need a date and a context. A statement that is true about a future fault-tolerant machine (it could factor large numbers) is not a statement about a machine that exists now, and a statement about a noisy device on a carefully chosen task is not a statement about useful work in general."),
      ],
    },
    {
      id: "mosca",
      heading: "Why ‘wait and see’ is risky for data that must stay secret",
      blocks: [
        p("Even if a large quantum computer is many years away, there is a reason to act earlier. Someone can record encrypted traffic today and decrypt it later, when a machine exists. This is often called ‘harvest now, decrypt later’ (background). A simple rule of thumb, usually credited to Michele Mosca (also background), says you have a problem if X + Y > Z, where X is how long the data must stay secret, Y is how long it takes you to migrate to quantum-safe methods, and Z is the time until a machine capable of breaking the current method exists."),
        table(
          ["Case (hypothetical numbers)", "X: secrecy needed", "Y: time to migrate", "Z: time to a machine", "X + Y", "Problem?"],
          [
            ["A chat message with no lasting value", "1 year", "2 years", "15 years", "3", "No"],
            ["Customer records", "10 years", "3 years", "15 years", "13", "No, but close"],
            ["Medical or identity records", "30 years", "3 years", "15 years", "33", "Yes"],
            ["A government secret", "50 years", "5 years", "15 years", "55", "Yes"],
          ],
          "A worked illustration with made-up numbers. I do not know Z, and nobody does. The point is the structure: long-lived secrets are at risk sooner than short-lived ones."),
        p("The table also shows why standards like NIST’s FIPS 203, 204 and 205 matter now: they let organisations shrink Y. If the replacements are in place before Z arrives, the sum falls below the line."),
      ],
    },
    {
      id: "words",
      heading: "Word list",
      blocks: [
        table(
          ["Term", "Plain meaning"],
          [
            ["Speed-up", "How much faster a method is than the best alternative as the problem grows"],
            ["Exponential speed-up", "A cost that grows like 2ⁿ replaced by one that grows like a power of n"],
            ["Quadratic speed-up", "A cost N replaced by √N"],
            ["Oracle", "A black box that answers a question about a candidate answer"],
            ["Period", "The number of steps after which a repeating sequence returns to its start"],
            ["Fault-tolerant", "Using error correction so long computations run reliably"],
            ["Noisy device", "A machine without full error correction, whose results degrade as circuits get longer"],
            ["Post-quantum cryptography", "Encryption designed to resist attacks by quantum computers, and still run on ordinary machines"],
          ],
          "Terms used on this page."),
      ],
    },
    {
      id: "next-steps",
      heading: "Where to go next",
      blocks: [
        ul(
          "To see the algorithms in more depth: Shor’s algorithm and Grover’s algorithm lessons.",
          "To understand the security side: the quantum cryptography lesson and the post-quantum pages.",
          "To see what hardware exists: the quantum hardware lesson and the processors pages.",
          "To judge claims with numbers: the Level 8 physics lessons explain why isolation is so hard, using decoherence calculations."
        ),
        p("If you read only one other page, make it the one on how a quantum computer works, which covers the amplitudes and interference used here."),
      ],
    },
    {
      id: "summary",
      heading: "Summary",
      blocks: [
        table(
          ["Reason", "Strength of the argument", "Key number from this page"],
          [
            ["Simulate quantum systems", "Natural, but depends on machines that do not yet exist at scale", "2⁵⁰ amplitudes = 18 petabytes naive"],
            ["Factoring (Shor)", "Proven algorithm; large machine needed", "Under 1 million noisy qubits, under a week (Gidney 2025)"],
            ["Search (Grover)", "Proven, but only quadratic", "N = 10⁶: 785 steps vs 500,000"],
            ["Everything else", "No known benefit", "–"],
          ],
          "The page in one table."
        ),
      ],
    },
    {
      id: "faq",
      heading: "Questions people ask",
      blocks: [
        h3("Will quantum computers replace classical computers?"),
        p("No. They are expected to complement them for a limited set of tasks. A classical computer will still control the quantum machine and handle everything else."),
        h3("Is it true they try every answer at once?"),
        p("No. A measurement gives one random result. Any advantage comes from designing the interference, as the previous page showed."),
        h3("When will they break encryption?"),
        p("I do not know, and nobody does. The 2025 estimate says what size of machine would be needed. NIST has already approved replacement standards, so the sensible response is to migrate, not to wait."),
        h3("Is a quadratic speed-up worth it?"),
        p("Sometimes. A 637-fold reduction in steps for a million items is large on paper, but each quantum step may cost far more than a classical one, so the practical benefit depends on the hardware."),
        h3("Why not just build faster classical computers?"),
        p("We do, and they keep improving. But the table of 2ⁿ costs shows that for some problems, speeding up the machine by a thousand times only adds about ten to the size you can handle (since 2¹⁰ = 1,024)."),
      ],
    },
    {
      id: "extra-check",
      heading: "Extra practice: judging speed-up claims",
      blocks: [
        p("Use the five-question test and the numbers above. All answers were computed."),
        check(
          ["W1. For N = 1,000,000 items, compare the average classical checks with Grover iterations.", "Classical average N/2 = 500,000. Grover (π/4)√N = 785.4, so about 785 iterations. The ratio is about 637."],
          ["W2. A job needs 3.6 × 10¹³ checks. If each Grover iteration takes one millisecond, how long does the search take?", "(π/4)√(3.6 × 10¹³) = 4.71 × 10⁶ iterations, at 1 ms each 4,712 seconds, about 78.5 minutes."],
          ["W3. Why is quadratic speed-up less impressive than exponential speed-up?", "Because its advantage grows only like √N, and a quantum iteration is much slower than a classical check. It matters only for very large searches, unlike an exponential speed-up whose advantage grows without bound."],
          ["W4. Name one problem where the quantum advantage is superpolynomial in theory, and one where it is only quadratic.", "Factoring (Shor) is superpolynomial in theory; unstructured search (Grover) is quadratic."],
        ),
      ],
    },
    {
      id: "problems",
      heading: "Practice problems",
      blocks: [
        check(
          ["A search over 10⁸ items. About how many Grover steps, and what is the average classical number of checks?", "(π/4)√10⁸ = 7,854 steps. Classical: 5 × 10⁷ checks."],
          ["If a classical computer becomes 1,000 times faster, how much larger a problem of cost 2ⁿ can it solve in the same time?", "About 10 more units of n, since 2¹⁰ ≈ 1,000."],
          ["Gidney’s 2019 estimate was 20 million qubits and 8 hours. By what factor did the qubit estimate fall by 2025?", "From 20 million to under 1 million, a factor of at least 20."],
          ["Which NIST standard covers key establishment: FIPS 203, 204 or 205?", "FIPS 203."],
          ["Why is ‘a million times faster’ a vague claim?", "It does not say whether the speed-up is exponential or quadratic, which problem, which classical method it is compared with, or the size of the machine needed."],
          ["Factor 21 using a = 2. (The powers of 2 modulo 21 are 2, 4, 8, 16, 11, 1.)", "The period is r = 6. x = 2³ = 8. gcd(7, 21) = 7 and gcd(9, 21) = 3, so 21 = 3 × 7."],
          ["For N = 15 and a = 4, find the period and the factors.", "Powers of 4: 4, 1, so r = 2. x = 4. gcd(3, 15) = 3 and gcd(5, 15) = 5."],
          ["Why does the Fourier step for r = 4 and a 16-value register give peaks at 0, 4, 8 and 12?", "Peaks fall at multiples of M/r = 16/4 = 4."],
          ["Using Mosca’s rule, is there a problem for data that must stay secret 20 years, with a 4-year migration and a machine expected in 25 years?", "X + Y = 24, which is less than Z = 25, so just barely no problem. A small change in Z flips the answer."],
          ["Why does loading data affect a Grover speed-up?", "If every record must be written in one at a time, loading costs about N steps, which cancels the square-root saving."],
        ),
      ],
    },
  ],
  refs: [
    { title: "How to factor 2048 bit RSA integers with less than a million noisy qubits", url: "https://arxiv.org/abs/2505.15917", publisher: "Craig Gidney (arXiv:2505.15917, 2025)", note: "Abstract opened. Less than a million noisy qubits and less than a week, compared with 20 million qubits and 8 hours in 2019; assumptions as listed in the text." },
    { title: "Post-quantum cryptography: FIPS approved", url: "https://csrc.nist.gov/news/2024/postquantum-cryptography-fips-approved", publisher: "NIST Computer Security Resource Center, August 13, 2024", note: "Opened. FIPS 203, 204 and 205, designed to resist future attacks by quantum computers." },
  ],
};
