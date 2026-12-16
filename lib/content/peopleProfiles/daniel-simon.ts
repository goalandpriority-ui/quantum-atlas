import type { Person } from "../people";

export const person: Person = {
  slug: "daniel-simon",
  name: "Daniel R. Simon",
  nationality: "Not stated in the sources we checked",
  field: "Theoretical computer science: cryptography and quantum complexity theory",
  affiliations: [
    "University of Toronto (PhD 1993, advised by Charles Rackoff)",
    "Microsoft Corporation, Redmond, Washington (affiliation on his 1996 and 1997 papers)",
    "Microsoft Research, Redmond (affiliation on his EUROCRYPT 1998 paper)",
  ],
  era: "algorithms",
  shortBio:
    "Cryptographer who in 1994 found an oracle problem that a quantum computer solves exponentially faster than any classical one; Shor built factoring on it.",
  whyTheyMatter:
    "Daniel Simon gave the first clean, natural-looking problem where a quantum computer beats every classical probabilistic algorithm by an exponential margin. A function hides a secret bit string s by pairing every input x with x XOR s; a quantum computer finds s with about n queries, while a classical machine needs roughly 2^(n/2). Peter Shor wrote that Simon’s algorithm inspired his factoring algorithm, and the same pattern became the hidden subgroup framework behind most exponential quantum speedups. Simon was trained as a cryptographer, and his other work, including the adaptive chosen-ciphertext attack model he defined with Charles Rackoff, shapes how encryption is judged today.",
  life: [
    { year: "1991", event: "With his doctoral adviser Charles Rackoff, writes “Non-Interactive Zero-Knowledge Proof of Knowledge and Chosen Ciphertext Attack”, published in the CRYPTO ’91 proceedings (Lecture Notes in Computer Science 576, pages 433–444)." },
    { year: "1993", event: "Receives a PhD from the University of Toronto for the dissertation “On Defining and Achieving Cryptographic Security in a Multiparty Network”, supervised by Charles Rackoff." },
    { year: "1994", event: "Presents “On the power of quantum computation” at the 35th IEEE Symposium on Foundations of Computer Science (FOCS) in Santa Fe, New Mexico; the proceedings version runs to pages 116–123." },
    { year: "1994", event: "Peter Shor’s factoring and discrete logarithm paper appears in the same FOCS proceedings, as Simon’s own reference list records." },
    { year: "1995", event: "On 31 August Shor posts the full version of his algorithms on arXiv (quant-ph/9508027); its introduction states that Simon’s algorithm inspired the work." },
    { year: "1996", event: "The journal version of Simon’s quantum paper is received by SIAM Journal on Computing on 7 February and accepted on 2 December." },
    { year: "1996", event: "Publishes “Anonymous Communication and Anonymous Cash” at CRYPTO ’96 in Santa Barbara (18–22 August), with his address given as Microsoft Corp., Redmond." },
    { year: "1997", event: "“On the Power of Quantum Computation” appears in SIAM Journal on Computing, volume 26, number 5, pages 1474–1483, dated October 1997, with his affiliation as Microsoft Corporation." },
    { year: "1997", event: "On 14 April Gilles Brassard and Peter Høyer post an exact quantum algorithm for Simon’s problem that always succeeds within a worst-case polynomial time bound." },
    { year: "1998", event: "Publishes “Finding Collisions on a One-Way Street”, showing that collision-resistant hashing cannot be built from one-way permutations by black-box means; EUROCRYPT ’98, LNCS 1403, pages 334–345, as Microsoft Research." },
    { year: "1998", event: "Bellare, Desai, Pointcheval and Rogaway, at Crypto ’98, credit the adaptive chosen-ciphertext attack model (CCA2) to Rackoff and Simon." },
    { year: "2010", event: "Hidenori Kuwakado and Masakatu Morii present a quantum distinguisher for the three-round Feistel cipher at IEEE ISIT in Austin (June 2010), an early use of Simon-style period finding against a block cipher structure." },
    { year: "2014", event: "Mark Tame and colleagues report in Physical Review Letters (published 11 November) the first experimental run of Simon’s algorithm, on a photonic cluster-state quantum computer." },
    { year: "2016", event: "On 18 February Kaplan, Leurent, Leverrier and Naya-Plasencia post a paper showing that Simon’s algorithm breaks several standard authentication modes if an attacker can query them in superposition." },
    { year: "2024", event: "On 15 January Singkanipa, Kasatkin, Zhou, Quiroz and Lidar post a demonstration of exponential speedup for a restricted Simon problem on 127-qubit IBM processors, with circuits of up to 58 qubits." },
  ],
  story: [
    {
      heading: "What the public record says about Daniel Simon",
      paras: [
        "Daniel Simon’s name is attached to one of the first algorithms every student of quantum computing learns, yet very little about his life is on public record. This profile uses only what the pages we opened state. The Mathematics Genealogy Project lists him as Daniel Ron Simon, PhD, University of Toronto, 1993, with Charles Weill Rackoff as adviser. His dissertation is titled “On Defining and Achieving Cryptographic Security in a Multiparty Network” (the genealogy page misspells one word of it). His quantum computing paper of 1997 and his cryptography papers of 1996 give his address as Microsoft Corporation, One Microsoft Way, Redmond, Washington; his 1998 EUROCRYPT paper gives Microsoft Research at the same address.",
        "None of the pages we opened states a year or place of birth, a nationality, an undergraduate degree, the date he joined or left Microsoft, or any prize. We have left all of these out. We also could not open a reliable listing of his later papers, so this profile does not try to describe his career after 1998.",
        "What the record does show is unusual. Simon was a cryptographer by training, not a physicist. His best-known paper is about quantum computation, but the other papers of his we could open sit in the main cryptography conferences: CRYPTO in 1991 and 1996, EUROCRYPT in 1998. That background matters for the story. The problem he found in 1994 is, at heart, a problem about finding a hidden key, the kind of question cryptographers ask every day. And two decades later, cryptographers turned his algorithm back on their own field, using it to break block cipher constructions in a quantum attack model.",
        "The rest of this profile is mostly about the ideas: what Simon’s problem is, why a quantum computer solves it so quickly, why a classical computer cannot, how Peter Shor turned it into factoring, and where the idea stands in 2026. It also covers his classical cryptography, because two of those results are still cited in textbooks.",
      ],
    },
    {
      heading: "Toronto, Charles Rackoff and the chosen-ciphertext attack",
      paras: [
        "Simon’s doctoral adviser, Charles Rackoff, is one of the founders of modern theoretical cryptography. Simon’s thesis title, about defining and achieving security in a multiparty network, shows the habit of mind he learned there: before you can prove a system secure, you must say precisely what an attacker is allowed to do and what counts as a break.",
        "The clearest example is the 1991 paper with Rackoff, “Non-Interactive Zero-Knowledge Proof of Knowledge and Chosen Ciphertext Attack”, printed in the CRYPTO ’91 proceedings. Its lasting legacy is a definition. When Bellare, Desai, Pointcheval and Rogaway set out in 1998 to compare all the standard security notions for public-key encryption, they named two kinds of chosen-ciphertext attack. The weaker one, CCA1, they credited to Naor and Yung. The stronger one, CCA2 or adaptive chosen-ciphertext attack, they attributed to Rackoff and Simon.",
        "In a CCA2 game the attacker has the public key and may ask a decryption oracle to decrypt any ciphertexts it likes, both before and after it sees the challenge ciphertext it is trying to break. The only thing it may not do is submit the challenge itself. The attack is called adaptive because later questions can depend on the challenge. This sounds generous to the attacker, but real systems often leak this kind of information: a server that answers “bad padding” or “decryption failed” is acting as a partial decryption oracle.",
        "CCA2 security is now the standard requirement for public-key encryption. Modern public-key schemes, post-quantum ones included, are usually designed and analysed against this model or a close analogue of it. So the same person who supplied one of the founding examples of quantum speedup also supplied one of the yardsticks by which quantum-safe encryption is judged.",
      ],
      worked: {
        title: "Why CCA2 matters: breaking textbook RSA with one decryption query",
        steps: [
          "Take toy RSA with primes p = 3 and q = 11, so N = 33 and φ(N) = (3 − 1)(11 − 1) = 20. Choose public exponent e = 3 and private exponent d = 7, since 3 × 7 = 21 ≡ 1 (mod 20).",
          "The secret message is m = 4. Its ciphertext is c = 4³ mod 33 = 64 mod 33 = 31. The attacker sees c = 31 but is not allowed to ask for its decryption.",
          "The attacker multiplies by the encryption of 2: c′ = 31 × 2³ mod 33 = 31 × 8 mod 33 = 248 mod 33 = 17. This is a different ciphertext, so a CCA2 oracle will decrypt it.",
          "The oracle returns 17⁷ mod 33 = 8. Because RSA is multiplicative, this is 2m mod 33.",
          "The attacker divides by 2 (multiplies by the inverse of 2 modulo 33, which is 17): 8 × 17 mod 33 = 136 mod 33 = 4. The message is recovered.",
          "Plain RSA is therefore not CCA2-secure. Practical schemes add randomised padding and checks so that a mauled ciphertext like 17 decrypts to nothing useful. The Rackoff–Simon definition is what makes that requirement precise.",
        ],
      },
    },
    {
      heading: "A cryptographer looks at quantum computers, 1993–1994",
      paras: [
        "By 1993 a small group of computer scientists had started to treat quantum computers as a complexity-theory question. David Deutsch had defined a quantum Turing machine in 1985. Deutsch and Richard Jozsa had shown in 1992 that a quantum computer can decide whether a function is constant or balanced with certainty in one query, where an exact classical algorithm needs many. Ethan Bernstein and Umesh Vazirani, at STOC 1993, had built the complexity class BQP and given an oracle problem, recursive Fourier sampling, that a quantum machine solves in polynomial time while a bounded-error classical machine needs superpolynomial time. All three papers appear in Simon’s reference list.",
        "Each result had a weakness. The Deutsch–Jozsa speedup disappears if the classical algorithm is allowed a small error probability: a few random queries tell constant from balanced with high confidence. The Bernstein–Vazirani separation was real but superpolynomial rather than exponential, and it came from a deliberately recursive, contrived construction. Nobody yet had a simple problem with an exponential gap against randomised classical algorithms.",
        "According to Scott Aaronson’s MIT lecture notes on quantum complexity, Simon was trying to prove the opposite: that quantum computers could not give an exponential speedup. The attempt failed, and the counterexample he found became his algorithm. The paper’s acknowledgements thank Charles Bennett, Ethan Bernstein, Gilles Brassard, Jeroen van de Graaf, Richard Jozsa and Dominic Mayers for discussions.",
        "Simon presented the result at the 35th IEEE Symposium on Foundations of Computer Science in Santa Fe in 1994, in proceedings edited by Shafi Goldwasser, pages 116 to 123. The same proceedings carried Peter Shor’s paper on factoring and discrete logarithms. The journal version was received by SIAM Journal on Computing on 7 February 1996, accepted on 2 December 1996 and printed in October 1997 in volume 26, number 5, an issue that also contains the full Bernstein–Vazirani paper and the Bennett–Bernstein–Brassard–Vazirani lower bound for quantum search. The journal abstract already notes that Shor’s algorithms built on Simon’s work.",
      ],
    },
    {
      heading: "Simon’s problem, stated carefully",
      paras: [
        "The input is a black-box function f that takes an n-bit string and returns a string of at least n bits. You may only learn about f by asking for f(x) at chosen inputs x; each such question is a query. You are promised that one of two things is true. Either f is one-to-one, so every input gives a different output. Or there is a secret non-zero n-bit string s such that f(x) = f(y) exactly when y = x or y = x ⊕ s, where ⊕ means bitwise XOR. In the second case every output value is shared by exactly two inputs, and the two partners always differ by the same mask s. The task is to tell which case holds and, in the second case, to find s.",
        "In the 1997 paper this is called the XOR-mask problem, written XMI(f). Many textbooks drop the one-to-one case and simply promise that a non-zero s exists; the two versions are equivalent for our purposes, because once you have a candidate s you can test it with two extra queries, f(0) and f(s).",
        "The promise is essential. Without it, f could be an arbitrary function and nothing special would be gained. With it, f has a hidden symmetry: shifting the input by s never changes the output. The mathematical name for this is a period under XOR, and finding s is a period-finding problem over bit strings. Shor’s factoring problem has the same shape over ordinary integers.",
        "Why does this look natural where earlier oracle problems did not? Shor’s 1995 paper says exactly that: Bernstein and Vazirani’s problem appears contrived, while Simon’s problem looks quite natural. A cryptographer would recognise it at once. If a function secretly ignores the difference between x and x ⊕ s, then s is like a key, and collisions in f leak it. Finding s classically is a collision search, which is why it is hard.",
        "Simon’s main theorem states that a quantum Turing machine computes XMI(f) with zero error in expected time O(n · T_f(n) + G(n)), where T_f(n) is the time to evaluate f once and G(n) is the time to solve an n-by-n system of linear equations over bits. Both terms are polynomial in n.",
      ],
    },
    {
      heading: "How the quantum algorithm works",
      paras: [
        "The algorithm repeats one short subroutine, which the paper calls Fourier-twice. It uses two registers: an n-qubit input register and an output register big enough to hold f(x).",
        "Step one: start the input register in all zeros and apply a Hadamard gate to every qubit. This produces an equal superposition of all 2^n inputs, each with amplitude 2^(−n/2). Step two: query the oracle once, computing f(x) reversibly into the output register. The joint state is now an equal superposition of all pairs (x, f(x)). Step three: apply Hadamard gates to the input register again. Then measure the input register, getting an n-bit string y.",
        "The trick is in what happens to the amplitudes. It helps to imagine first measuring the output register, even though the algorithm does not need to. If the result is some value v, the input register collapses to an equal superposition of the two inputs that give v, namely x₀ and x₀ ⊕ s. The second round of Hadamards turns each basis string x into a sum over all y with sign (−1)^(x·y), where x·y is the dot product of the bit strings, counted modulo 2. The two terms from x₀ and x₀ ⊕ s carry signs (−1)^(x₀·y) and (−1)^(x₀·y + s·y). If s·y is even, the signs agree and the amplitudes add. If s·y is odd, they are opposite and cancel exactly.",
        "So every measured y satisfies s·y = 0 modulo 2, and all such y are equally likely. Each run produces one random linear equation that s must satisfy. Because the cancellation does not depend on which v was found, the output register can be ignored altogether.",
        "This is the core of quantum interference as a computational resource. The oracle is called once per run, on a superposition of all inputs, but that alone gives nothing; a measurement right after the query would return a single random (x, f(x)) pair. The second Hadamard layer arranges for the wrong answers to cancel, leaving only strings that carry information about the global property s.",
      ],
      worked: {
        title: "Simon’s algorithm by hand for n = 3 and s = 110",
        steps: [
          "Choose s = 110. A valid f pairs each input with its partner under XOR with 110: f(000) = f(110) = a, f(001) = f(111) = b, f(010) = f(100) = c, f(011) = f(101) = d. Check one pair: 010 ⊕ 110 = 100.",
          "After the first Hadamards and one query, the state is (1/√8) times the sum of |x⟩|f(x)⟩ over all eight x.",
          "Suppose the output register would read c. The input register is then (|010⟩ + |100⟩)/√2.",
          "After the second Hadamards, the amplitude of each y is (1/√2)(1/√8)[(−1)^(010·y) + (−1)^(100·y)] = (1/4)(−1)^(010·y)[1 + (−1)^(110·y)].",
          "If 110·y = 0 the bracket is 2, so the amplitude is ±1/2 and the probability is 1/4. If 110·y = 1 the amplitude is 0.",
          "The strings with 110·y = 0 are y = 000, 001, 110 and 111. Each is measured with probability 1/4, and the other four strings never appear.",
          "Suppose two runs give y = 001 and y = 111. They give equations s₃ = 0 and s₁ + s₂ + s₃ = 0 (mod 2), so s₁ = s₂. The only non-zero solution is s = 110.",
          "Confirm with two classical queries: f(000) = a and f(110) = a, so the mask is real. Total: two quantum runs, two quantum queries, plus two checking queries.",
        ],
      },
    },
    {
      heading: "From random equations to the secret: how many runs?",
      paras: [
        "Each run returns a uniformly random string y from the set of strings orthogonal to s. That set is a subspace of dimension n − 1 over the two-element field: it contains 2^(n−1) strings, including the all-zero string, which carries no information. To pin down s you need n − 1 linearly independent equations. Once you have them, Gaussian elimination over bits, the same row reduction taught in school but with 1 + 1 = 0, leaves exactly one non-zero solution.",
        "The question is how many random draws you need before you have n − 1 independent ones. Suppose you already hold k independent equations. They span 2^k strings. A fresh random y lies outside that span with probability 1 − 2^k / 2^(n−1). So the expected number of draws to get the next independent equation is 1 / (1 − 2^(k−n+1)). Adding these for k = 0 up to n − 2 gives the expected total.",
        "The early terms are close to 1, because a random string is very unlikely to fall into a small span. Only the last few equations are costly: the very last one needs two draws on average. The sum comes to about n + 0.61 for large n, so the expected number of quantum queries grows only linearly with n. Simon’s paper states the expected number of repetitions as O(n).",
        "Two further points matter in practice. First, the algorithm as described has zero error but only an expected running time; in an unlucky run it could keep drawing dependent equations. Simon’s paper also gives a bounded-error version that stops after a fixed number of runs, and the probability that n − 1 completely random draws from the subspace already span it is about 0.289, so a few extra runs make failure very unlikely. Second, in 1997 Brassard and Høyer showed how to remove the luck entirely, with an exact algorithm that always succeeds within a worst-case polynomial bound.",
        "The classical post-processing, Gaussian elimination on an n-by-n bit matrix, takes about n³ simple operations. That is why Simon’s theorem has the G(n) term: the quantum part supplies the equations, and an ordinary computer solves them.",
      ],
      worked: {
        title: "Expected number of quantum runs for n = 4",
        steps: [
          "With n = 4, the strings orthogonal to s form a space of dimension 3 containing 2³ = 8 strings. We need 3 independent equations.",
          "With 0 equations in hand, a draw is useless only if it is the zero string: probability 1/8. Expected draws for the first equation: 1 / (1 − 1/8) = 8/7 ≈ 1.143.",
          "With 1 equation, its span has 2 strings. A draw is useless with probability 2/8. Expected draws: 1 / (1 − 2/8) = 4/3 ≈ 1.333.",
          "With 2 equations, the span has 4 strings. Useless with probability 4/8. Expected draws: 1 / (1 − 4/8) = 2.",
          "Total expected quantum runs: 1.143 + 1.333 + 2 = 4.476, so about 4.5 oracle queries on average.",
          "For comparison, a classical algorithm for n = 4 must find a colliding pair among 16 inputs. With only 16 inputs that is cheap, which is why small demonstrations cannot show an advantage; the gap appears only as n grows (see the table in the next section).",
        ],
      },
    },
    {
      heading: "Why a classical computer needs exponentially many queries",
      paras: [
        "A classical algorithm learns about s only by finding a collision: two different inputs x and y with f(x) = f(y). Then s = x ⊕ y. Until it finds one, every output it has seen is different, and those different outputs are consistent with almost every possible s. Each pair of queried inputs rules out only one candidate value of s, namely their XOR.",
        "This is the birthday problem. After k distinct queries there are k(k − 1)/2 pairs, and each pair collides with probability about 1 / 2^n when s is chosen at random. For a reasonable chance of success the number of pairs must be comparable to 2^n, so k must be about 2^(n/2). Allowing randomness does not help, because the algorithm cannot aim its queries at a secret it does not know. Aaronson’s lecture notes make the argument rigorous with Yao’s minimax principle, fixing a random s and showing that every deterministic strategy then has a small chance of success.",
        "Simon’s own theorem is stated more conservatively. For a randomly constructed oracle, any probabilistic Turing machine that makes at most 2^(n/4) queries cannot guess the right answer with probability greater than 1/2 + 2^(−n/2). From this he derives an oracle relative to which quantum polynomial time is not contained in classical bounded-error probabilistic time. In the notation of complexity theory, there is an oracle relative to which BQP is not contained in BPP.",
        "The table below makes the gap concrete. The classical column uses the birthday estimate √(2 ln 2 · 2^n) ≈ 1.18 × 2^(n/2), which is the number of random queries that gives roughly an even chance of finding a collision. The quantum column is the expected number of runs from the previous section. For n = 128, the size of a block-cipher key, the classical figure is about 2 × 10^19 queries, while the quantum algorithm expects under 130.",
        "The separation is exponential in the number of queries, and it holds against every classical algorithm, including ones that use randomness and are allowed a small error. That was the new thing in 1994.",
      ],
      table: {
        caption: "Queries needed for Simon’s problem (our calculation from the formulas in this section)",
        head: ["n (bits)", "Inputs 2^n", "Classical, about 50% success (≈ 1.18 × 2^(n/2))", "Simon’s proven bound (2^(n/4))", "Quantum, expected runs"],
        rows: [
          ["10", "1,024", "38", "6", "10.6"],
          ["20", "1,048,576", "1,206", "32", "20.6"],
          ["40", "about 1.1 × 10^12", "about 1.2 million", "1,024", "40.6"],
          ["64", "about 1.8 × 10^19", "about 5.1 × 10^9", "65,536", "64.6"],
          ["128", "about 3.4 × 10^38", "about 2.2 × 10^19", "about 4.3 × 10^9", "128.6"],
        ],
      },
    },
    {
      heading: "From Simon to Shor",
      paras: [
        "Peter Shor’s factoring paper, in the arXiv version posted on 31 August 1995, discusses Simon in its introduction. It says Simon improved on Bernstein and Vazirani with a much simpler oracle construction, that Simon’s problem looks natural where theirs looks contrived, and that Simon’s algorithm inspired the work in Shor’s paper. Aaronson’s lecture notes put it more bluntly, describing Shor’s algorithm as Simon’s algorithm plus some number theory.",
        "The parallel is close. Factoring a number N reduces, by classical number theory, to finding the order r of a random number a modulo N: the smallest r with a^r ≡ 1 (mod N). The function f(x) = a^x mod N is periodic with period r, so f(x) = f(x + r) = f(x + 2r) and so on. That is a period-finding problem, exactly like Simon’s, except that the period is an integer under ordinary addition instead of a bit string under XOR.",
        "Shor’s algorithm follows the same three moves. Put the input register into a uniform superposition, query f once, then apply a Fourier transform to the input register and measure. In Simon’s case the Fourier transform over bit strings is just a layer of Hadamard gates. In Shor’s case it is the quantum Fourier transform over the integers modulo 2^m, which needs controlled phase rotations as well as Hadamards. The measured value is then close to a multiple of 2^m / r, and a classical continued-fraction step extracts r, playing the role of Simon’s linear algebra.",
        "This change of group is what turned a toy oracle problem into a threat to RSA. Simon’s function is an abstract black box; Shor’s function, modular exponentiation, is something anyone can compute with an ordinary circuit. The oracle disappears, and the speedup applies to an explicit problem of great practical importance.",
        "Simon’s journal abstract, written after Shor’s result was known, says as much: Shor’s quantum polynomial-time algorithms for discrete logarithms and factoring are based on Simon’s work. The order of publication, with both papers at FOCS 1994, can make the two look simultaneous, but the logical order runs from Simon to Shor.",
      ],
      table: {
        caption: "Simon’s algorithm and Shor’s order finding side by side",
        head: ["Feature", "Simon (1994)", "Shor order finding (1994)"],
        rows: [
          ["Hidden structure", "f(x) = f(x ⊕ s) for a secret bit string s", "f(x) = f(x + r) for a secret integer r"],
          ["Group", "n-bit strings under XOR", "Integers under addition"],
          ["Function", "Black-box oracle", "Explicit: f(x) = a^x mod N"],
          ["Quantum transform", "Hadamard on each qubit", "Quantum Fourier transform"],
          ["One run yields", "A random y with s·y = 0 (mod 2)", "A value near a multiple of 2^m / r"],
          ["Classical step", "Gaussian elimination over bits", "Continued fractions and gcd"],
          ["Runs needed", "About n", "A small number, repeated for confidence"],
        ],
      },
    },
    {
      heading: "What Simon’s result did not show",
      paras: [
        "Simon’s theorem is an oracle separation, and that limits what it proves. It shows that a quantum computer can learn a particular property of a black-box function with exponentially fewer queries than any classical algorithm. It does not show that BQP differs from BPP in the real world, where there are no black boxes and every function comes with a circuit that computes it. In complexity theory, results that hold relative to an oracle are called relativised, and many famous relativised separations do not settle the unrelativised question.",
        "The point is not pedantic. A classical algorithm given the actual circuit for f might find structure that a black-box algorithm cannot see. No one has proved that factoring is classically hard; Shor’s algorithm is exponentially faster than the best known classical method, not provably so. Whether BPP equals BQP remains open in 2026.",
        "Second, Simon’s problem has no direct practical use. The APS Physics synopsis of the first experiment in 2014 says so plainly, describing it as a possible benchmark rather than an application. Real functions rarely come with a promise that they are exactly two-to-one under a fixed XOR mask.",
        "Third, the promise is fragile. If f is only approximately periodic, or if the oracle is noisy, the clean cancellation weakens. Simon’s paper includes a bounded-error variant for an approximate version of the promise, but the strong guarantees hold only when the structure is exact. Noise on real hardware has the same effect, as later experiments found.",
        "Fourth, the speedup is in query complexity. The quantum algorithm needs n qubits for the input, enough qubits for f’s output, the circuit for f itself, and the classical linear algebra. If evaluating f is expensive, that cost is paid on every run, though only about n times. For cryptographic uses, the assumption that an attacker can query a secret-keyed function in superposition is itself the hardest part, as the 2016 cryptanalysis papers acknowledge.",
        "None of this diminishes the result. It explains why the community treats Simon’s algorithm as a proof of principle and a template, not as a tool in its own right.",
      ],
    },
    {
      heading: "Exact algorithms and the hidden subgroup framework",
      paras: [
        "Simon’s original algorithm runs in expected polynomial time with zero error. It is always right when it stops, but there is no fixed bound on how long it might take. On 14 April 1997 Gilles Brassard and Peter Høyer posted “An Exact Quantum Polynomial-Time Algorithm for Simon’s Problem”. They generalised Simon’s method and combined it with ideas from Grover’s search algorithm, so that each run is guaranteed to produce a new independent equation. The result is an algorithm that is always correct and always finishes within a worst-case polynomial time bound.",
        "Their abstract draws a complexity consequence. There is a decision problem solvable exactly, with no error at all, in quantum polynomial time, while a bounded-error classical algorithm needs expected exponential time when the input is a black box. That strengthens Simon’s separation from zero-error-on-average to exact.",
        "The wider legacy is the hidden subgroup problem. In Simon’s problem the inputs form a group, n-bit strings under XOR, and the set {0, s} is a subgroup of it. The function f is constant on each coset of that subgroup, the pairs {x, x ⊕ s}, and different on different cosets. The task is to find the subgroup. Shor’s order finding has the same form for the integers, where the hidden subgroup is all multiples of r. Discrete logarithms are a hidden subgroup problem in a two-dimensional group.",
        "Stated this way, a single recipe covers them all: superposition, one query, Fourier transform over the group, measure, then classical post-processing. For abelian groups, where the order of combining elements does not matter, the recipe works efficiently in general. For some non-abelian groups, such as the symmetric group behind graph isomorphism and the dihedral group connected to some lattice problems, no efficient quantum algorithm is known. Much of the research on exponential quantum speedups since the late 1990s has been an attempt to push this framework into new groups.",
        "Simon’s problem is the simplest member of the family: the group is a vector space over the two-element field, and the Fourier transform is a single layer of Hadamard gates. That is why it is the natural first example in courses, before the number theory of Shor’s algorithm is introduced.",
      ],
    },
    {
      heading: "Simon’s algorithm as a tool against symmetric cryptography",
      paras: [
        "For about fifteen years, Simon’s algorithm was regarded as a teaching example. Then cryptographers noticed that some block cipher constructions contain exactly the hidden XOR period it needs.",
        "In June 2010, at the IEEE International Symposium on Information Theory in Austin, Hidenori Kuwakado and Masakatu Morii presented a quantum distinguisher between the three-round Feistel cipher and a random permutation. Classically, three Feistel rounds with secret round functions are known to give a pseudorandom permutation; a quantum distinguisher shows that this guarantee fails if the adversary can query the cipher on quantum superpositions, because a cleverly built function of the cipher has a hidden period.",
        "In February 2016 Marc Kaplan, Gaëtan Leurent, Anthony Leverrier and María Naya-Plasencia posted “Breaking Symmetric Cryptosystems using Quantum Period Finding”. Their abstract makes the general point. Classical collision attacks need about 2^(n/2) queries, but when the collisions follow a hidden period, Simon’s algorithm finds them with O(n) quantum queries. They show that the standard authentication and authenticated-encryption modes CBC-MAC, PMAC, GMAC, GCM and OCB are completely broken in this model, that several CAESAR competition candidates are affected, and that Simon’s algorithm gives an exponential speedup of classical slide attacks.",
        "The key qualification is the attack model. These attacks assume superposition queries: the attacker sends a quantum superposition of messages to a device holding the secret key and receives the superposition of answers. A normal network service accepts classical messages only, so the attacks do not apply to it directly. The results matter for the theory of post-quantum security, for white-box or obfuscated implementations where the attacker holds the code, and as a warning that a security proof against classical queries does not carry over automatically. The same paper notes that secure constructions in the superposition model do exist.",
        "There is a pleasing loop here. A cryptographer, trying to bound quantum power, discovered a quantum speedup; twenty years later cryptographers used that speedup to test the ciphers they rely on.",
      ],
      worked: {
        title: "The hidden period in a one-key Even–Mansour cipher (textbook construction)",
        steps: [
          "The Even–Mansour cipher takes a public random permutation P on n-bit blocks and a secret key k. Here we use the one-key form E(x) = P(x ⊕ k) ⊕ k.",
          "The attacker builds a new function g(x) = E(x) ⊕ P(x). Evaluating g needs one query to E and one evaluation of the public P.",
          "Compute g(x ⊕ k) = P(x ⊕ k ⊕ k) ⊕ k ⊕ P(x ⊕ k) = P(x) ⊕ k ⊕ P(x ⊕ k).",
          "Compare with g(x) = P(x ⊕ k) ⊕ k ⊕ P(x). The same three terms appear, so g(x ⊕ k) = g(x) for every x. The key k is a hidden XOR period of g.",
          "For a random P, g is close enough to two-to-one that Simon’s algorithm returns k with about n superposition queries. For n = 128 that is roughly 130 queries.",
          "Classically, Even–Mansour is designed so that recovering k needs on the order of 2^(n/2) = 2^64 ≈ 1.8 × 10^19 combined queries for n = 128. The exponential gap is the same one as in the table above, now aimed at a real construction.",
        ],
      },
    },
    {
      heading: "Back to classical cryptography: collisions on a one-way street",
      paras: [
        "Simon’s other widely cited result is purely classical and also about collisions. His EUROCRYPT 1998 paper, “Finding Collisions on a One-Way Street: Can Secure Hash Functions Be Based on General Assumptions?”, asks whether a collision-resistant hash function can be built from a one-way permutation, the most basic object in cryptography: a function that is easy to compute and hard to invert.",
        "His answer is that it cannot be done by any black-box construction. He builds an oracle relative to which one-way permutations, and several other standard primitives, exist, but collision-intractable hash functions do not, under a strong definition of security. Any proof that builds such hash functions from one-way permutations would therefore have to use the internal code of the permutation, not just call it as a black box. In the language of the field, it would have to be non-relativising.",
        "The paper’s abstract draws a practical lesson: it partly justifies the common habit of treating collision-resistant hash functions as a primitive in their own right, rather than trying to derive them from weaker assumptions. SHA-2 and SHA-3 are trusted because they have resisted attack, not because they reduce to something simpler.",
        "The method echoes the quantum paper. Both are oracle results. Both say that relative to a carefully built black box, one kind of computation cannot do what another can. In 1994 the black box separated quantum from classical algorithms; in 1998 it separated one cryptographic primitive from another.",
        "Between these two papers Simon also published “Anonymous Communication and Anonymous Cash” at CRYPTO ’96 in Santa Barbara, pages 61 to 73. We could open only the bibliographic record of that paper, not its text, so we do not describe its contents here beyond its title and venue.",
      ],
    },
    {
      heading: "Running Simon’s algorithm on real hardware, 2014–2025",
      paras: [
        "The first experiment came twenty years after the algorithm. Mark Tame and colleagues, B. A. Bell, C. Di Franco, W. J. Wadsworth and J. G. Rarity, published “Experimental Realization of a One-Way Quantum Computer Algorithm Solving Simon’s Problem” in Physical Review Letters on 11 November 2014. They used photons in a five-qubit cluster state and implemented the algorithm by measurement-based, or one-way, quantum computing: the computation is driven by choosing the bases of single-qubit measurements on an entangled resource state. They ran a logical two-qubit version of the problem, queried representative black-box functions, and report good agreement with theory. The APS Physics synopsis of the work counts six qubits in the set-up and says the device solved the problem in three quarters of the steps a classical computer needs.",
        "A two-qubit problem cannot show an exponential gap; the experiment was a proof that the protocol works, plus an analysis of resources for larger n. The real question, whether noisy hardware can show the predicted scaling, waited for larger devices.",
        "In January 2024, P. Singkanipa, V. Kasatkin, Z. Zhou, G. Quiroz and D. A. Lidar posted “Demonstration of Algorithmic Quantum Speedup for an Abelian Hidden Subgroup Problem”, later published in Physical Review X. They ran a modified Simon problem, in which the hidden period has a fixed Hamming weight w, on two 127-qubit IBM superconducting processors, with circuits of up to 58 qubits. For small enough w they report an exponential speedup in how time-to-solution scales with problem size, though of lower quality than the noiseless algorithm would give. Dynamical decoupling pulses, which suppress interaction with the environment, increased the speedup exponent and widened the range of w that showed exponential behaviour; measurement error mitigation helped further.",
        "These are claims about scaling in an oracle setting, made by the authors, and they come with stated limits: restricted Hamming weight, moderate sizes, and noise that reduces the advantage. But they show how far the idea has come. A problem invented in 1994 to probe the limits of quantum power is now used as a benchmark for whether real devices deliver the speedups theory promises.",
      ],
      table: {
        caption: "Experiments on Simon’s problem in the sources we checked",
        head: ["Year", "Team", "Platform", "Size", "Reported result"],
        rows: [
          ["2014", "Tame, Bell, Di Franco, Wadsworth, Rarity", "Photonic five-qubit cluster state (one-way computing)", "Logical two-qubit problem", "Agreement with theory; first experimental realisation"],
          ["2024 (posted), 2025 (v3)", "Singkanipa, Kasatkin, Zhou, Quiroz, Lidar", "Two 127-qubit IBM superconducting processors", "Circuits up to 58 qubits", "Exponential speedup for small Hamming weight w, below the noiseless ideal"],
        ],
      },
    },
  ],
  keyContributions: [
    {
      title: "Simon’s problem and algorithm",
      year: "1994",
      description:
        "Defined the XOR-mask problem: a function either is one-to-one or pairs each input x with x ⊕ s for a secret s. Gave a quantum algorithm that finds s with zero error in expected time O(n · T_f(n) + G(n)), using about n queries, each followed by Hadamard transforms and a measurement that yields a random linear equation in s. Presented at FOCS 1994 and published in SIAM Journal on Computing in 1997.",
    },
    {
      title: "Exponential oracle separation of quantum and classical computation",
      year: "1994",
      description:
        "Proved that for a randomly constructed oracle, a probabilistic classical machine limited to 2^(n/4) queries cannot do better than guessing, up to an advantage of 2^(−n/2). This gave an oracle relative to which BQP is not contained in BPP, the first simple exponential separation against bounded-error classical algorithms, using a problem short enough to analyse by hand.",
    },
    {
      title: "The template for Shor’s algorithm",
      year: "1994–1995",
      description:
        "Simon’s structure of superposition, one query, Fourier transform and classical post-processing is the pattern Peter Shor followed for factoring and discrete logarithms. Shor’s paper states that Simon’s algorithm inspired it. The pattern was later generalised into the abelian hidden subgroup problem, which covers most known exponential quantum speedups, including discrete logarithms.",
    },
    {
      title: "Adaptive chosen-ciphertext attack (CCA2), with Charles Rackoff",
      year: "1991",
      description:
        "In a CRYPTO ’91 paper on non-interactive zero-knowledge proofs of knowledge, Rackoff and Simon considered an attacker who may ask for decryptions even after seeing the challenge ciphertext. Bellare, Desai, Pointcheval and Rogaway credit this adaptive model, CCA2, to them. CCA2 security is now the standard target for public-key encryption.",
    },
    {
      title: "Black-box separation of hash functions from one-way permutations",
      year: "1998",
      description:
        "Built an oracle relative to which one-way permutations exist but collision-intractable hash functions do not. So no black-box construction can derive collision-resistant hashing from one-way permutations. The abstract notes that the result partly supports treating collision-resistant hash functions as a primitive in their own right, rather than deriving them from weaker assumptions.",
    },
  ],
  publications: [
    {
      title: "Non-Interactive Zero-Knowledge Proof of Knowledge and Chosen Ciphertext Attack (with Charles Rackoff)",
      year: "1991",
      venue: "Advances in Cryptology: CRYPTO ’91, Lecture Notes in Computer Science 576, pp. 433–444",
      url: "https://api.crossref.org/works/10.1007/3-540-46766-1_35",
    },
    {
      title: "On the Power of Quantum Computation (preliminary version)",
      year: "1994",
      venue: "Proceedings of the 35th IEEE Symposium on Foundations of Computer Science, Santa Fe, pp. 116–123",
    },
    {
      title: "Anonymous Communication and Anonymous Cash",
      year: "1996",
      venue: "Advances in Cryptology: CRYPTO ’96, Lecture Notes in Computer Science, pp. 61–73",
      url: "https://api.openalex.org/works/doi:10.1007%2F3-540-68697-5_5",
    },
    {
      title: "On the Power of Quantum Computation",
      year: "1997",
      venue: "SIAM Journal on Computing 26(5), pp. 1474–1483",
      url: "https://web.cs.miami.edu/home/burt/learning/csc595.251/s0097539796298637.pdf",
    },
    {
      title: "Finding Collisions on a One-Way Street: Can Secure Hash Functions Be Based on General Assumptions?",
      year: "1998",
      venue: "Advances in Cryptology: EUROCRYPT ’98, Lecture Notes in Computer Science 1403, pp. 334–345",
      url: "https://link.springer.com/chapter/10.1007/BFb0054137",
    },
  ],
  legacy: [
    "Simon’s problem is the standard first example of an exponential quantum speedup. Unlike the Deutsch–Jozsa problem, its advantage survives when the classical algorithm is allowed randomness and a small error, and unlike the Bernstein–Vazirani recursive construction, it is short enough to analyse by hand. That combination is why it appears early in nearly every course on quantum algorithms.",
    "Its most important descendant is Shor’s algorithm. Shor took Simon’s recipe, replaced XOR with ordinary addition and Hadamard gates with the quantum Fourier transform, and obtained polynomial-time factoring and discrete logarithms. Both Shor’s own paper and Simon’s journal abstract record this line of influence. The later hidden subgroup framework, which organises most known exponential quantum speedups, starts from the same observation.",
    "Since 2010 the algorithm has had a second life in cryptanalysis. Quantum distinguishers for Feistel ciphers and the 2016 attacks on CBC-MAC, GCM, OCB and other modes all rely on Simon’s period finding in the superposition-query model. These results shaped how researchers define post-quantum security for symmetric primitives, and they showed that a classical security proof does not automatically survive quantum queries.",
    "In classical cryptography, the CCA2 attack model from Rackoff and Simon is the yardstick for public-key encryption, including the post-quantum schemes now being deployed, and Simon’s 1998 hash-function oracle shows the limits of building one primitive from another by black-box means. Few researchers have left lasting marks on both sides of the line between quantum algorithms and classical cryptography.",
  ],
  misconceptions: [
    {
      myth: "Simon’s algorithm proves that quantum computers are exponentially faster than classical ones.",
      fact: "It proves an exponential gap in queries to a black-box oracle. Whether BQP differs from BPP for problems given by explicit circuits is still an open question. Oracle separations show what cannot be proved by certain techniques and give strong evidence, but not a proof.",
    },
    {
      myth: "Simon’s algorithm came after Shor’s and was a simplified version of it.",
      fact: "The logical order is the reverse. Both papers appeared at FOCS 1994, but Shor’s 1995 arXiv version states that Simon’s algorithm inspired his work, and Simon’s journal abstract notes that Shor’s algorithms built on it.",
    },
    {
      myth: "The 2016 quantum attacks mean AES-GCM and similar modes are broken by quantum computers.",
      fact: "The attacks need superposition queries to a device holding the secret key. Ordinary use over a network gives an attacker only classical queries, so the attacks do not apply directly. They matter for the theory of quantum security models and for special settings, not for routine encrypted traffic.",
    },
    {
      myth: "A quantum computer finds the secret string s in a single run.",
      fact: "Each run yields one random linear equation s·y = 0 (mod 2). About n runs are needed to collect n − 1 independent equations, followed by classical Gaussian elimination. The speedup is from about 2^(n/2) queries to about n, not to one.",
    },
  ],
  faq: [
    {
      q: "Who is Daniel R. Simon?",
      a: "Daniel Ron Simon is a computer scientist who earned his PhD at the University of Toronto in 1993 under Charles Rackoff, with a thesis on cryptographic security in multiparty networks. His papers from 1996 to 1998 list Microsoft Corporation and Microsoft Research in Redmond as his affiliation. He is best known for Simon’s problem and algorithm (1994), and in cryptography for the CCA2 attack model with Rackoff and a 1998 black-box separation result for hash functions. The sources we checked do not give his birth date, birthplace or nationality.",
    },
    {
      q: "What is Simon’s problem in one sentence?",
      a: "Given black-box access to a function f on n-bit strings that is promised to satisfy f(x) = f(y) exactly when y equals x or x ⊕ s for some secret non-zero string s (or, in the original version, to be one-to-one), find s. The hidden s is a period under bitwise XOR. A quantum computer solves it with about n queries, while any classical algorithm needs on the order of 2^(n/2).",
    },
    {
      q: "Why does each run of the quantum algorithm give an equation s·y = 0?",
      a: "After the query, inputs x and x ⊕ s carry the same output, so their amplitudes travel together. The second layer of Hadamard gates gives each output string y a contribution from both inputs, with signs (−1)^(x·y) and (−1)^(x·y + s·y). When s·y is odd the two signs are opposite and cancel. When s·y is even they add. Only strings with s·y = 0 (mod 2) survive, all with equal probability.",
    },
    {
      q: "How many qubits does Simon’s algorithm need?",
      a: "It needs n qubits for the input register and enough qubits for the output of f, which in the original statement has at least n bits, so at least 2n qubits in all, plus any ancilla qubits used inside the circuit that computes f. The number of runs is about n. This is why small demonstrations can only show a few-bit version: the 2014 photonic experiment solved a logical two-qubit problem.",
    },
    {
      q: "How did Simon’s algorithm lead to Shor’s algorithm?",
      a: "Shor noticed that factoring reduces to finding the period of a^x mod N, which has the same shape as Simon’s problem: a function that repeats under a hidden shift. He kept Simon’s structure, a uniform superposition, one evaluation of the function and a Fourier transform, but replaced the Hadamard layer with the quantum Fourier transform over the integers, and Simon’s linear algebra with continued fractions. Shor’s paper says Simon’s algorithm inspired it.",
    },
    {
      q: "Is Simon’s algorithm useful in practice?",
      a: "Not as a stand-alone application. Real functions seldom carry an exact XOR period with a promise. Its uses are as a teaching example, as the template for Shor’s algorithm and the hidden subgroup framework, as a benchmark for quantum hardware, and in theoretical cryptanalysis of symmetric ciphers in the superposition-query model, where some constructions do contain a hidden XOR period.",
    },
    {
      q: "What is the difference between Simon’s algorithm and the Bernstein–Vazirani algorithm?",
      a: "Bernstein–Vazirani finds a hidden string a in the linear function f(x) = a·x mod 2 with one quantum query against n classical ones, a polynomial gap. Their exponential-type separation needed a recursive construction. Simon’s problem gives an exponential gap, about n against 2^(n/2) queries, against randomised classical algorithms with a single, non-recursive problem. Shor’s paper calls Simon’s construction much simpler and more natural.",
    },
    {
      q: "What did Brassard and Høyer add in 1997?",
      a: "Simon’s algorithm is always correct when it stops, but its running time is only bounded on average, since each run might return an equation you already have. Brassard and Høyer combined ideas from Simon’s and Grover’s algorithms so that every run is guaranteed to produce a new independent equation. Their algorithm is exact and runs within a worst-case polynomial bound, which yields a decision problem solvable with no error in quantum polynomial time but needing expected exponential time for bounded-error classical algorithms with black-box access.",
    },
    {
      q: "What is CCA2 and why is it linked to Simon?",
      a: "CCA2, or adaptive chosen-ciphertext attack, is a security model for encryption in which the attacker can ask for decryptions of any ciphertexts except the target, even after seeing the target. Bellare, Desai, Pointcheval and Rogaway, in their 1998 comparison of security notions, attribute this model to Rackoff and Simon’s CRYPTO ’91 paper. A scheme secure under CCA2 resists attacks that tamper with ciphertexts and watch how the receiver reacts.",
    },
    {
      q: "Has Simon’s algorithm been run on a real quantum computer?",
      a: "Yes. Tame and colleagues ran a two-qubit logical version on a photonic cluster-state computer, published in Physical Review Letters in November 2014 and described as the first experimental realisation. In 2024 Singkanipa, Lidar and colleagues ran a restricted version, with the hidden period limited to a fixed Hamming weight, on two 127-qubit IBM processors with circuits up to 58 qubits, and reported an exponential scaling speedup for small Hamming weight, below what the noiseless algorithm would give.",
    },
  ],
  related: [
    { label: "Simon’s algorithm", href: "/algorithms/simons-algorithm" },
    { label: "Shor’s algorithm", href: "/algorithms/shors-algorithm" },
    { label: "Bernstein–Vazirani algorithm", href: "/algorithms/bernstein-vazirani" },
    { label: "Deutsch–Jozsa algorithm", href: "/algorithms/deutsch-jozsa" },
    { label: "Quantum Fourier transform", href: "/algorithms/quantum-fourier-transform" },
    { label: "Hidden subgroup problem", href: "/dictionary/hidden-subgroup-problem" },
    { label: "Oracle separation", href: "/dictionary/oracle-separation" },
    { label: "Query complexity", href: "/dictionary/query-complexity" },
    { label: "BQP", href: "/dictionary/bqp" },
    { label: "Post-quantum cryptography", href: "/dictionary/post-quantum-cryptography" },
  ],
  relatedPeople: ["peter-shor", "ethan-bernstein", "umesh-vazirani", "gilles-brassard", "richard-jozsa", "david-deutsch"],
  reviewed: "December 2026",
  sources: [
    {
      title: "D. R. Simon, “On the Power of Quantum Computation”, SIAM Journal on Computing 26(5), 1997 (PDF copy of the journal article)",
      url: "https://web.cs.miami.edu/home/burt/learning/csc595.251/s0097539796298637.pdf",
      note: "Journal article: author affiliation (Microsoft Corporation, Redmond), received and accepted dates, FOCS 1994 preliminary version (Santa Fe, pp. 116–123), problem definition, Theorems 3.2–3.4, the Fourier-twice routine, acknowledgements and reference list.",
    },
    {
      title: "Mathematics Genealogy Project: Daniel Ron Simon",
      url: "https://www.mathgenealogy.org/id.php?id=81272",
      note: "Full name, PhD from the University of Toronto in 1993, dissertation title and adviser Charles Weill Rackoff.",
    },
    {
      title: "Crossref record: Rackoff and Simon, Non-Interactive Zero-Knowledge Proof of Knowledge and Chosen Ciphertext Attack (CRYPTO ’91)",
      url: "https://api.crossref.org/works/10.1007/3-540-46766-1_35",
      note: "Authors, title, CRYPTO ’91 proceedings in Lecture Notes in Computer Science, pages 433–444 and DOI. The record gives no abstract.",
    },
    {
      title: "Bellare, Desai, Pointcheval and Rogaway, Relations Among Notions of Security for Public-Key Encryption Schemes (full paper, 1999)",
      url: "https://www.di.ens.fr/david.pointcheval/Documents/Papers/1998_crypto.pdf",
      note: "Checked that the paper attributes the adaptive chosen-ciphertext attack (CCA2) to Rackoff and Simon and CCA1 to Naor and Yung; extended abstract at Crypto ’98, LNCS 1462.",
    },
    {
      title: "OpenAlex record: D. R. Simon, Anonymous Communication and Anonymous Cash (CRYPTO ’96)",
      url: "https://api.openalex.org/works/doi:10.1007%2F3-540-68697-5_5",
      note: "Author affiliation (Microsoft Corp., Redmond), CRYPTO ’96 in Santa Barbara, 18–22 August 1996, pages 61–73. No abstract was available, so the paper’s content is not described.",
    },
    {
      title: "Springer: D. R. Simon, Finding Collisions on a One-Way Street (EUROCRYPT ’98)",
      url: "https://link.springer.com/chapter/10.1007/BFb0054137",
      note: "Affiliation Microsoft Research, LNCS 1403, pages 334–345, and the abstract’s result: an oracle with one-way permutations but no collision-intractable hash functions.",
    },
    {
      title: "P. W. Shor, Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer (arXiv abstract)",
      url: "https://arxiv.org/abs/quant-ph/9508027",
      note: "Submission date 31 August 1995, DOI of the SIAM journal version and the abstract.",
    },
    {
      title: "P. W. Shor, same paper, ar5iv HTML full text",
      url: "https://ar5iv.labs.arxiv.org/html/quant-ph/9508027",
      note: "Introduction passages on Simon: his simpler oracle construction, his problem looking natural, and the statement that Simon’s algorithm inspired Shor’s work.",
    },
    {
      title: "S. Aaronson, MIT 6.845 Quantum Complexity Theory, Lecture 6 notes (MIT OpenCourseWare)",
      url: "https://ocw.mit.edu/courses/6-845-quantum-complexity-theory-fall-2010/a585b23120e0a5237255554863a06f7f_MIT6_845F10_lec06.pdf",
      note: "Statement of Simon’s problem, the O(n)-query algorithm, the 2^(n/2) classical bound via the birthday argument, the account that Simon set out to disprove exponential speedups, and Shor as Simon plus number theory.",
    },
    {
      title: "G. Brassard and P. Høyer, An Exact Quantum Polynomial-Time Algorithm for Simon’s Problem (arXiv)",
      url: "https://arxiv.org/abs/quant-ph/9704027",
      note: "Submission date 14 April 1997 and the abstract: exact worst-case polynomial algorithm combining Simon’s and Grover’s ideas, and the resulting exact separation.",
    },
    {
      title: "Crossref record: Kuwakado and Morii, Quantum distinguisher between the 3-round Feistel cipher and the random permutation (ISIT 2010)",
      url: "https://api.crossref.org/works/10.1109%2FISIT.2010.5513654",
      note: "Title, authors, IEEE ISIT 2010 in Austin, 13–18 June 2010, pages 2682–2685 and DOI.",
    },
    {
      title: "Kaplan, Leurent, Leverrier and Naya-Plasencia, Breaking Symmetric Cryptosystems using Quantum Period Finding (arXiv)",
      url: "https://arxiv.org/abs/1602.05973",
      note: "Submission date 18 February 2016 and abstract: O(n) quantum queries against 2^(n/2) classical, CBC-MAC, PMAC, GMAC, GCM and OCB broken in the superposition model, CAESAR candidates, slide attacks.",
    },
    {
      title: "Tame et al., Experimental Realization of a One-way Quantum Computer Algorithm Solving Simon’s Problem (arXiv)",
      url: "https://arxiv.org/abs/1410.3859",
      note: "Authors, five-qubit cluster state, logical two-qubit version, claim of first experimental realisation, and the Physical Review Letters DOI.",
    },
    {
      title: "APS Physics synopsis: Simon Says Speed Up (Physics 7, s131)",
      url: "https://physics.aps.org/articles/v7/s131",
      note: "Publication date 11 November 2014 and reference Phys. Rev. Lett. 113, 200501; six qubits in the set-up, three quarters of the classical steps, and the remark that the algorithm has no practical application.",
    },
    {
      title: "Singkanipa, Kasatkin, Zhou, Quiroz and Lidar, Demonstration of Algorithmic Quantum Speedup for an Abelian Hidden Subgroup Problem (arXiv)",
      url: "https://arxiv.org/abs/2401.07934v3",
      note: "Submission date 15 January 2024, two 127-qubit IBM processors, circuits up to 58 qubits, fixed Hamming weight restriction, role of dynamical decoupling and measurement error mitigation, Physical Review X DOI.",
    },
  ],
};
