import type { Person } from "../people";

export const person: Person = {
  slug: "oded-regev",
  name: "Oded Regev",
  nationality: "Not stated in the sources we opened (studied and taught in Israel, then worked in the United States and France)",
  field: "Theoretical computer science: lattice-based cryptography, quantum computation and complexity theory",
  affiliations: [
    "Courant Institute of Mathematical Sciences, New York University (full professor from 2012; Silver Professor, per his homepage)",
    "CNRS, École Normale Supérieure, Paris (research director, 2010–2012)",
    "Tel Aviv University (senior lecturer 2004–2006; associate professor with tenure 2006–2011)",
    "University of California, Berkeley (postdoc, 2003–2004)",
    "Institute for Advanced Study, Princeton (postdoc, 2001–2003)",
  ],
  era: "modern",
  shortBio:
    "Computer scientist at NYU’s Courant Institute who introduced learning with errors (LWE), won the 2018 Gödel Prize, and in 2023 proposed a new quantum factoring algorithm.",
  whyTheyMatter:
    "Regev sits on both sides of the quantum threat to cryptography. In 2005 he defined learning with errors, a problem about solving noisy linear equations, and proved that breaking it on average would give a quantum algorithm for hard lattice problems in the worst case. That result, which won the 2018 Gödel Prize, became a base for lattice-based encryption, the family behind two of the post-quantum standards NIST approved in August 2024. He has also worked on the attacking side: lattice problems through the hidden subgroup lens, the complexity of 2-local Hamiltonians with Julia Kempe and Alexei Kitaev, and a 2023 factoring algorithm whose circuits are smaller than Shor’s per run, at the price of more runs and an unproven assumption.",
  life: [
    { year: "1992–1995", event: "Studies for a B.Sc. in mathematics and computer science at Tel Aviv University, according to his CV; he is on the Dean’s List of Honour there from 1993 to 1997." },
    { year: "1995–1997", event: "Completes an M.Sc. in computer science at Tel Aviv University with Yossi Azar as advisor. In 1997 he receives the Marcus and Celia Maus Prize in Computer Science." },
    { year: "1997–2001", event: "Does his Ph.D. in computer science at Tel Aviv University, again advised by Yossi Azar. His CV lists a Wolf Foundation Prize for Excellence in 1999 and a Tel Aviv University Prize for Excellence in 2000." },
    { year: "2001–2003", event: "Postdoctoral member of the Institute for Advanced Study in Princeton." },
    { year: "2003", event: "Posts “Quantum Computation and Lattice Problems” on arXiv on 1 April, linking the unique shortest vector problem to the dihedral hidden subgroup problem. Receives a best paper award at STOC 2003 and moves to UC Berkeley as a postdoc (2003–2004)." },
    { year: "2004", event: "Returns to Tel Aviv University as a senior lecturer. On 24 June he, Julia Kempe and Alexei Kitaev post the proof that the 2-local Hamiltonian problem is QMA-complete." },
    { year: "2005", event: "Presents the learning with errors paper at STOC 2005. His CV lists the Krill Prize for Excellence in Scientific Research, the Bergmann Memorial Research Award and the Raymond and Beverly Sackler Career Development Chair, all in 2005." },
    { year: "2006", event: "Becomes associate professor with tenure at Tel Aviv University. Shares the Eurocrypt 2006 best paper award with P. Nguyen and gives a plenary tutorial on lattice-based cryptography at CRYPTO 2006." },
    { year: "2008", event: "Receives a European Research Council Starting Grant, listed on his CV at €822,000." },
    { year: "2009", event: "The full version of the LWE paper appears in the Journal of the ACM, volume 56, issue 6." },
    { year: "2010", event: "Moves to Paris as a CNRS research director at the École Normale Supérieure (2010–2012). Gives an invited survey on learning with errors at CCC 2010 and posts, with Bo’az Klartag, an exponential separation between one-way quantum and classical communication." },
    { year: "2012", event: "Joins the Courant Institute at New York University as a full professor." },
    { year: "2017", event: "Gives the Ruth and Irving Adler Expository Lecture at the Institute for Advanced Study." },
    { year: "2018", event: "Wins the Gödel Prize for “On lattices, learning with errors, random linear codes, and cryptography”; the prize is presented at ICALP 2018 in Prague, 9–13 July." },
    { year: "2019", event: "Receives a Simons Investigator award, listed on his short biography and homepage." },
    { year: "2023", event: "Posts “An Efficient Quantum Factoring Algorithm” on arXiv on 12 August; his homepage lists the journal version in the Journal of the ACM, 2025." },
  ],
  story: [
    {
      heading: "Tel Aviv, Princeton and Berkeley",
      paras: [
        "Every degree Regev holds comes from Tel Aviv University. His CV lists a B.Sc. in mathematics and computer science from 1992 to 1995, an M.Sc. in computer science from 1995 to 1997 and a Ph.D. in computer science from 1997 to 2001, the master’s and doctorate both supervised by Yossi Azar. It also records student prizes: the Dean’s List of Honour from 1993 to 1997, the Marcus and Celia Maus Prize in 1997, a Wolf Foundation Prize for Excellence in 1999 and a Tel Aviv University Prize for Excellence in 2000. None of the pages we opened describes his thesis topic, so we do not guess at it.",
        "None of those pages (his CV, short biography, homepage and the prize announcement among them) states his nationality, birth year or birthplace either, so this profile leaves them out rather than infer them from where he studied. The sources do map where the work happened: Israel until 2001 and again from 2004 to 2010, the United States for two postdocs and from 2012 onwards, and France from 2010 to 2012.",
        "After the Ph.D. he was a postdoc at the Institute for Advanced Study in Princeton from 2001 to 2003 and at the University of California, Berkeley from 2003 to 2004. These years produced his first quantum papers. On 1 April 2003 he posted “Quantum Computation and Lattice Problems”, whose abstract claims the first explicit connection between the two subjects. His CV records a best paper award at STOC 2003 the same year; it does not name the paper, so we do not either. On 24 June 2004, with Julia Kempe and Alexei Kitaev, he posted the proof that the 2-local Hamiltonian problem is QMA-complete.",
        "In 2004 he returned to Tel Aviv University as a senior lecturer and became an associate professor with tenure in 2006. The 2005 paper that defined learning with errors was presented at STOC 2005 during these years. Between 2006 and 2017 his CV lists eight doctoral students across Tel Aviv, Paris and New York, among them Ishay Haviv, Klim Efremenko, Noah Stephens-Davidowitz and Alexander Golovnev, and between 2008 and 2020 nine postdocs, including Vadim Lyubashevsky, Divesh Aggarwal and Daniel Dadush.",
        "Read together, the early papers show a question about attack. Could a quantum computer solve lattice problems the way Shor’s algorithm solves factoring? His answer was not a fast algorithm but a reduction, which later turned around and became the security argument for a new kind of encryption.",
      ],
    },
    {
      heading: "What a lattice is, and why its problems are hard",
      paras: [
        "A lattice is every point you can reach by adding whole-number multiples of a few fixed vectors, called a basis. In two dimensions, the vectors (2, 0) and (1, 3) generate a tilted grid: (0, 0), (2, 0), (1, 3), (3, 3), (−1, 3) and so on. The same grid has many bases. The pair (2, 0) and (9, 3) generates exactly the same points, because (9, 3) = (1, 3) + 4 × (2, 0), but it is long and skewed, and hides the grid’s short vectors.",
        "The shortest vector problem (SVP) asks for the shortest non-zero lattice point. The closest vector problem asks for the lattice point nearest a target. In two dimensions you can read both off a picture. In hundreds of dimensions, given a skewed basis, nobody knows how to do much better than searching an exponentially large region. Regev’s 2010 survey describes the best known algorithms for the related problems as taking time 2 to the O(n) in dimension n, and notes that quantum algorithms do not seem to help.",
        "Cryptography uses approximate versions. GapSVP with factor γ asks you to tell apart lattices whose shortest vector has length at most 1 from those where it is longer than γ. SIVP asks for n short independent vectors, again within a factor γ. Larger γ makes the problems easier, but for polynomial factors such as n to the 1.5, where Regev’s theorem lands, no efficient algorithm is known, classical or quantum.",
        "This is why lattices matter to quantum computing. RSA and elliptic curves rest on problems with a hidden period, which Shor’s algorithm finds. Lattices are highly structured too, so in the early 2000s it was a real question whether a similar quantum attack existed.",
      ],
    },
    {
      heading: "Lattices and the dihedral hidden subgroup problem (2003)",
      paras: [
        "The hidden subgroup problem is the common shape of most known exponential quantum speed-ups. A function on a group is constant on the cosets of an unknown subgroup and differs between cosets; the task is to find the subgroup. For commutative groups, such as the integers modulo N in Shor’s algorithm, the quantum Fourier transform solves it efficiently. For many non-commutative groups no efficient method is known.",
        "The dihedral group, the rotations and reflections of a regular polygon, is one of the simplest non-commutative groups. Regev’s 2003 abstract states two results. First, an algorithm that solves the dihedral hidden subgroup problem by coset sampling, the standard approach, would solve the unique shortest vector problem, the version of SVP in which the shortest vector is much shorter than every non-parallel one. Second, the dihedral problem can itself be solved with a routine for average-case subset sum, the task of picking numbers from a random list that add up to a target. Chaining the two gives a quantum reduction from Θ(n to the 2.5)-unique-SVP to average-case subset sum.",
        "In plain words: anyone who found a fast algorithm for random subset sum instances would hand a quantum computer a way to find unusually short lattice vectors.",
        "This is a reduction, not an attack. It broke no lattice problem. It turned a vague hope, that Fourier sampling might break lattices, into a precise question about one group, and so marked where an attack on lattice cryptography would have to come from. The sources we opened report no efficient quantum algorithm for the dihedral problem, and lattice cryptography rests on none being found.",
        "A related tool runs through his lattice work. His short biography credits him with introducing Gaussian measures into lattice-based cryptography, and the 2005 LWE paper draws its errors from a discretised normal distribution of width about αp. Bell-shaped weightings behave smoothly when added and rescaled, which is what reductions between lattice problems need.",
      ],
    },
    {
      heading: "Two qubits at a time: the 2-local Hamiltonian problem (2004)",
      paras: [
        "A Hamiltonian describes the energies of a physical system, and its lowest eigenvalue is the ground-state energy. A k-local Hamiltonian on n qubits is a sum of terms that each touch at most k qubits. The k-local Hamiltonian problem asks whether the ground-state energy is below a threshold a or above a threshold b. For QMA, the quantum analogue of NP, this problem plays the role satisfiability plays for NP: it is complete, so every QMA problem reduces to it.",
        "The question was how small k could be. The 2004 abstract records that completeness was already known for 3-local terms and that the 1-local case is in P. That left k = 2, pairwise interactions, which is what most physical systems have. Kempe, Kitaev and Regev proved that 2-local is QMA-complete.",
        "They gave two independent proofs, one using only elementary linear algebra and one using a perturbation-theory technique for analysing the sum of two Hamiltonians when one is much stronger. The strong term pushes some qubits into a low-energy subspace, and inside it the weak 2-local terms act like a 3-local interaction. The abstract suggests the technique may be useful elsewhere. It also states that adiabatic computation with 2-local interactions on qubits is equivalent to standard quantum computation, so restricting to pairs costs no power.",
        "The limit is that QMA-completeness is a worst-case statement. It does not say that typical materials are hard to simulate, and it gives no recipe for building a computer from a given material.",
      ],
      worked: {
        title: "How compact a 2-local Hamiltonian is",
        steps: [
          "Take n = 50 qubits. The full Hamiltonian is a 2^50 × 2^50 matrix, about 1.1 × 10^15 rows.",
          "A 2-local term acts on one pair of qubits. There are 50 × 49 / 2 = 1,225 pairs.",
          "Each term is a 4 × 4 matrix, 16 complex numbers, so all terms together need at most 1,225 × 16 = 19,600 numbers.",
          "So a 20,000-number input describes an object with more than 10^15 dimensions. QMA-completeness means that estimating its lowest eigenvalue is, in the worst case, as hard as any QMA problem.",
        ],
      },
    },
    {
      heading: "Learning with errors: linear equations that are slightly wrong",
      paras: [
        "Learning with errors (LWE) fixes a dimension n, a modulus p and a secret vector s of n numbers modulo p. You see many random vectors a and, for each, b = ⟨a, s⟩ + e modulo p, where e is a small error from a narrow bell-shaped distribution. The task is to recover s.",
        "Without errors, Gaussian elimination solves this in polynomial time from about n equations. With errors, each elimination step adds multiples of equations, the errors pile up, and the result carries almost no information. Regev’s 2010 survey makes the point with four unknowns modulo 17; the example below uses two.",
        "The 2005 paper, published in the Journal of the ACM in 2009 and posted to arXiv in January 2024, views LWE three ways: as learning parity with noise generalised from modulus 2 to larger p; as decoding a random linear code from noisy outputs; and, through its main theorem, as hard as worst-case lattice problems. The survey lists the best known algorithms as all exponential in n, the fastest being the Blum, Kalai and Wasserman algorithm with 2 to the O(n) samples and time.",
      ],
      worked: {
        title: "A toy LWE instance modulo 17",
        steps: [
          "Secret s = (5, 11), errors from {−1, 0, +1}. The equations are 3s₁ + 7s₂ ≈ 8, 10s₁ + 2s₂ ≈ 3, 6s₁ + 13s₂ ≈ 3 and s₁ + 9s₂ ≈ 3 (mod 17), with errors +1, −1, 0 and +1.",
          "Check the first: 3 × 5 + 7 × 11 = 92, and 92 mod 17 = 7. Adding +1 gives 8.",
          "Treat the first two equations as exact and eliminate. The unique solution is (3, 12). It fits the third equation within 1, but the fourth gives 3 + 108 = 111 ≡ 9, off by 6. Elimination returns a confident wrong answer.",
          "Search works at this size: 17² = 289 candidates. Allowing each equation an error of at most 1, two equations leave 9 candidates, three leave 2, and all four leave only (5, 11).",
          "At n = 256 and p near 65,536 there are about 2^4,096 candidates, and the best known methods still take time exponential in n.",
        ],
      },
    },
    {
      heading: "Why breaking LWE would solve hard lattice problems",
      paras: [
        "Cryptography needs random instances to be hard, and many problems that are hard in the worst case are easy on most inputs. Regev’s Theorem 1.1 rules that out for LWE. Informally: if an efficient algorithm solves LWE with modulus p and error width αp above 2√n, then an efficient quantum algorithm approximates GapSVP and SIVP within about n/α on every lattice. With the paper’s example parameters, p of order n² and α = 1/(√n log² n), the factor is about n to the 1.5, up to logarithms.",
        "The reduction is quantum even though LWE and its cryptosystem are classical. The paper says quantum computation is needed in one step, which uses an oracle that finds the lattice point closest to a nearby target. Classically, that answer is a point the algorithm already knows. Quantumly, it can be used to uncompute, erasing a register reversibly and leaving a useful superposition, so an LWE solver becomes a sampler of short lattice vectors.",
        "The consequence is a security argument tuned to quantum attackers: break the scheme and you have a quantum algorithm for worst-case lattice problems, which nobody knows how to build. Against classical attackers it says a little less. The paper names removing the quantum step as its main open question and records that Chris Peikert later gave a classical reduction, losing the iterative structure and the link to SIVP. The 2010 survey adds that classical hardness for exponentially large moduli rests on GapSVP, while polynomial moduli need less standard or quantum assumptions.",
      ],
      table: {
        caption: "Best known algorithms for LWE in dimension n, as listed in Regev’s 2010 survey",
        head: ["Method", "Samples needed", "Running time"],
        rows: [
          ["Maximum likelihood", "O(n)", "2^O(n log n)"],
          ["Naive coordinate-by-coordinate search", "2^O(n log n)", "about 2^O(n log n)"],
          ["Blum–Kalai–Wasserman", "2^O(n)", "2^O(n)"],
          ["Gaussian elimination (no errors only)", "about n", "polynomial"],
        ],
      },
    },
    {
      heading: "The 2005 public-key cryptosystem",
      paras: [
        "The private key is s. The public key is m LWE samples made with s. The paper takes a prime p between n² and 2n², m = (1 + ε)(n + 1) log p samples for a small constant ε, and an error width α asymptotically below 1/(√n log n), for example 1/(√n log² n).",
        "To encrypt a bit, the sender adds up a random subset of the samples, giving (Σa, Σb), and for the bit 1 adds ⌊p/2⌋ to the second part. The receiver computes b − ⟨a, s⟩ modulo p. The inner products cancel and only the sum of the chosen errors is left, plus ⌊p/2⌋ for a 1, so the receiver outputs 0 if the result is closer to 0 than to ⌊p/2⌋, and 1 otherwise. Without s, the samples look uniformly random, so the subset sum hides the bit.",
        "According to the abstract, public keys shrink to Õ(n²) and encryption expands messages by Õ(n), against Õ(n⁴) and Õ(n²) for earlier lattice schemes, and keys fall to Õ(n) if users share a random string. The 2010 survey describes ring-LWE, a structured variant over polynomials with keys roughly linear in n and fast Fourier arithmetic.",
      ],
      worked: {
        title: "Encrypting and decrypting one bit with n = 4, p = 23",
        steps: [
          "p = 23 is a prime between n² = 16 and 2n² = 32. Secret s = (7, 2, 15, 9); errors are −1, 0 or +1.",
          "Public samples: a₁ = (4, 18, 1, 9), b₁ = 0; a₂ = (12, 5, 20, 3), b₂ = 7; a₃ = (8, 8, 14, 1), b₃ = 14; a₄ = (17, 2, 6, 11), b₄ = 14; a₅ = (1, 21, 10, 4), b₅ = 5; a₆ = (19, 13, 3, 16), b₆ = 4. For example ⟨a₁, s⟩ = 28 + 36 + 15 + 81 = 160 ≡ 22, and the error +1 gives 23 ≡ 0.",
          "Encrypt 1 with the subset {1, 3, 4, 6}. The a’s sum to (48, 41, 24, 37) ≡ (2, 18, 1, 14); the b’s sum to 32 ≡ 9. Adding ⌊23/2⌋ = 11 gives 20.",
          "Decrypt: ⟨(2, 18, 1, 14), s⟩ = 14 + 36 + 15 + 126 = 191 ≡ 7, and 20 − 7 = 13. That is 2 from 11 and 10 from 0, so the output is 1.",
          "The leftover 2 is the sum of the chosen errors (+1, −1, +1, +1). Decryption works while that sum stays below p/4, about 5.75 here.",
        ],
      },
    },
    {
      heading: "The Gödel Prize and the road to standards",
      paras: [
        "The 2018 Gödel Prize, announced by the European Association for Theoretical Computer Science, went to Regev alone for the LWE paper, citing the Journal of the ACM version (volume 56, issue 6, 2009) and the STOC 2005 preliminary version. The announcement credits the paper with introducing LWE, proving its average-case hardness from worst-case lattice problems and giving a simpler, more efficient encryption scheme, and calls LWE the foundation for countless later works. The prize, USD 5,000, was presented at ICALP 2018 in Prague, 9–13 July. Earlier recognition on his CV includes the Eurocrypt 2006 best paper award with P. Nguyen, plenary talks at CRYPTO 2006 and PQCrypto 2006 and 2010, and the CCC 2010 invited survey on LWE.",
        "On 13 August 2024 the US Secretary of Commerce approved three post-quantum standards. The NIST announcement describes FIPS 203, the Module-Lattice-Based Key-Encapsulation Mechanism Standard derived from CRYSTALS-KYBER, and FIPS 204, the Module-Lattice-Based Digital Signature Standard derived from CRYSTALS-Dilithium. FIPS 205, from SPHINCS+, is hash-based. The announcement does not name LWE, and we did not open the standards’ technical text, so we do not state which exact problem each relies on.",
        "What the 2005 theorem guarantees should be stated precisely. It covers unstructured LWE with error width above 2√n, relative to worst-case lattice problems, under a quantum reduction. Deployed schemes use structured variants and parameters chosen by cryptanalysis. The 2010 survey lists as open whether general lattice problems reduce to the ideal lattices behind ring-LWE, and calls LWE’s quantum resistance a conjecture.",
      ],
      table: {
        caption: "Lattice cryptosystem sizes before and after the 2005 scheme, from the paper’s abstract, with values for n = 256 ignoring logarithmic factors",
        head: ["Measure", "Earlier lattice schemes", "Regev 2005", "n = 256: earlier vs 2005"],
        rows: [
          ["Public key size", "Õ(n⁴)", "Õ(n²)", "4,294,967,296 vs 65,536"],
          ["Message expansion factor", "Õ(n²)", "Õ(n)", "65,536 vs 256"],
          ["Public key with shared random string", "not given", "Õ(n)", "not given vs 256"],
        ],
      },
    },
    {
      heading: "Quantum communication: one message is enough (2010)",
      paras: [
        "Communication complexity asks how many bits two parties, Alice and Bob, must exchange to compute a function of their joint inputs; the quantum version counts qubits. The abstract of Bo’az Klartag and Regev’s paper, posted on 19 September 2010, starts from Ran Raz’s STOC 1999 result: a partial function, defined only on inputs meeting a promise, with a two-round quantum protocol of O(log n) qubits, while any classical randomised bounded-error protocol needs polynomially many bits.",
        "It had been open since whether the same exponential separation could be reached with a quantum protocol of only one round, a single message from Alice to Bob. Klartag and Regev settled it in the affirmative. The arXiv listing puts the paper in computational complexity, metric geometry and quantum physics; the geometry class signals the kind of tools used for the classical lower bound, which the abstract does not describe.",
        "One-way communication is the simplest protocol there is, so an exponential gap there shows how much a logarithmic number of qubits can carry. The separation is unconditional: unlike speed-up claims for factoring, it rests on no unproven hardness assumption. Its limit is that the function is a designed partial problem, valuable for what it shows is possible rather than for everyday tasks.",
      ],
    },
    {
      heading: "A new route to quantum factoring (2023)",
      paras: [
        "On 12 August 2023 Regev posted “An Efficient Quantum Factoring Algorithm”. The abstract says it factors an n-bit integer by running a circuit of Õ(n^1.5) gates √n + 4 times independently, then doing polynomial-time classical post-processing. The paper puts Shor’s circuit at Õ(n²) gates with fast multiplication. His homepage lists the journal version in the Journal of the ACM, 2025.",
        "Shor looks for the period of a single number a raised to a long exponent z modulo N. Regev takes d = √n small primes b₁, …, b_d, sets a_i = b_i², and studies the product of the a_i to the powers z_i modulo N over a d-dimensional grid. Each exponent needs only O(√n) bits. The circuit squares the n-bit register once per exponent bit and multiplies by a product of small a_i, which is cheap because each a_i has O(log n) bits. The paper counts about O(√n) expensive squarings per run, which is where the saving comes from.",
        "Instead of a period, Regev finds a lattice L: the exponent vectors z whose product is 1 modulo N. Classical lattice reduction combines √n + 4 runs into a short vector of L, which gives b, the product of the b_i to the powers z_i, with b² ≡ 1 modulo N. If b is not ±1, gcd(b − 1, N) is a non-trivial factor.",
        "Correctness rests on a number-theoretic heuristic, which the abstract compares to those behind subexponential classical factoring. The paper needs a short vector of L, of length about exp(O(√n)), outside a smaller sublattice, and its existence is not proven. The abstract ends: “It is currently not clear if the algorithm can lead to improved physical implementations in practice.”",
      ],
      worked: {
        title: "How a square root of 1 gives a factor: N = 77",
        steps: [
          "Take N = 77 and small primes b = (2, 3, 5), so a = (4, 9, 25).",
          "z = (−1, 2, 0) lies in L because a₁^(−1) × a₂² = 81 / 4 ≡ 1 (mod 77). Check: 4 × 58 = 232 = 3 × 77 + 1, so 1/4 ≡ 58, and 81 × 58 = 4,698 = 61 × 77 + 1.",
          "Form b = b₁^(−1) × b₂² = 9 / 2. Since 2 × 39 = 78 ≡ 1, 1/2 ≡ 39, so b = 9 × 39 = 351 ≡ 43 (mod 77).",
          "43² = 1,849 = 24 × 77 + 1, and 43 is neither 1 nor 76, so it is a non-trivial square root of 1.",
          "gcd(42, 77) = 7 and gcd(44, 77) = 11, and 7 × 11 = 77. For a 2,048-bit N, finding such a short vector needs the quantum runs and lattice reduction.",
        ],
      },
    },
    {
      heading: "Costs, limits and the first improvements",
      paras: [
        "Per run, Regev’s circuit has about n^1.5 gates against about n² for Shor, ignoring constants and logarithms, so each run is roughly √n times smaller, and the paper says its depth is smaller by about √n too. But there are √n + 4 runs, so the total over all runs is of the same order as Shor’s. The gain is per circuit, which could help hardware that keeps computations coherent only briefly; the paper makes no hardware claim.",
        "The price is memory. The paper states that its circuit uses O(n^1.5) qubits, more than the O(n) of optimised Shor implementations, that hidden constants may make it inefficient at sizes such as 2,048 bits, and that repeated squaring blocks Shor’s space-saving tricks.",
        "On 2 October 2023 Seyoon Ragavan and Vinod Vaikuntanathan posted a fix. Their abstract reports O(n log n) qubits and O(n^1.5 log n) gates, matching Shor’s qubit count up to a logarithm while keeping Regev’s gate count, by using Fibonacci numbers in the exponent, an idea adapted from Kaliski’s reversible computing work. They also made the post-processing tolerate a constant fraction of corrupted runs, where Regev’s analysis needed all runs to succeed. Regev’s paper notes that Ekerå and Gärtner extended the approach, most notably to discrete logarithms.",
        "On the sources we opened, none reports a hardware run at a scale that matters for cryptography.",
      ],
      table: {
        caption: "Factoring circuit costs from the arXiv abstracts, with n = 2,048 evaluated ignoring constants and logarithmic factors",
        head: ["Algorithm", "Gates per run", "Qubits", "Runs", "n = 2,048 (gates per run, qubits, runs)"],
        rows: [
          ["Shor (as cited by Ragavan and Vaikuntanathan)", "O(n² log n)", "O(n log n)", "not stated in the abstract", "4,194,304; 22,528; not stated"],
          ["Regev 2023", "Õ(n^1.5)", "O(n^1.5)", "√n + 4", "92,682; 92,682; about 49"],
          ["Ragavan and Vaikuntanathan 2023", "O(n^1.5 log n)", "O(n log n)", "O(√n)", "92,682; 22,528; about 49"],
        ],
      },
    },
    {
      heading: "Paris, New York and the work beyond cryptography",
      paras: [
        "From 2010 to 2012 Regev was a CNRS research director (second class) at the École Normale Supérieure in Paris, and in 2012 he became a full professor at NYU’s Courant Institute. His homepage gives his title as Silver Professor. His CV records service as associate editor-in-chief of Theory of Computing since 2011, on the SIAM Journal on Computing board from 2013 to 2016 and on ECCC’s scientific board since 2009, plus a 2009 Wolfson grant shared with Julia Kempe and membership of the Simons Collaboration on Algorithms and Geometry in 2014. In 2017 he gave the Adler Expository Lecture at the Institute for Advanced Study, and in 2019 he received a Simons Investigator award.",
        "His homepage in late 2026 shows a change of emphasis. Its recent news and papers are mostly computational biology: interpretable models of RNA splicing, RNA localisation to nuclear speckles (Science Advances 2024, Nucleic Acids Research 2026) and a lab hiring wet-lab and computational researchers, while the 2025 factoring paper is still listed. We report this as the page shows it and do not speculate about how his time is divided.",
        "The thread through his work is hidden structure buried in noise: a short lattice vector, a secret behind slightly wrong equations, or a lattice of exponents that a quantum computer can reveal.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Learning with errors and its worst-case hardness",
      year: "2005",
      description:
        "Defined the problem of recovering a secret from random linear equations modulo p with small Gaussian errors, and proved that solving it on average would give a quantum algorithm for approximating GapSVP and SIVP within about n/α on every lattice. The paper was presented at STOC 2005, published in the Journal of the ACM in 2009 and won the 2018 Gödel Prize. LWE became a starting point for a large body of lattice-based cryptography.",
    },
    {
      title: "A simpler lattice public-key cryptosystem",
      year: "2005",
      description:
        "In the same paper, gave an encryption scheme whose public key is a list of LWE samples and whose ciphertext is a random subset sum, with ⌊p/2⌋ added for the bit 1. Public keys shrank from Õ(n⁴) to Õ(n²) and message expansion from Õ(n²) to Õ(n), compared with earlier lattice schemes, and to Õ(n) for keys when users share a random string.",
    },
    {
      title: "Lattices through the dihedral hidden subgroup problem",
      year: "2003",
      description:
        "Showed that an algorithm for the dihedral hidden subgroup problem using coset sampling would solve the unique shortest vector problem, and that the dihedral problem reduces to average-case subset sum, giving a quantum reduction from Θ(n^2.5)-unique-SVP to subset sum. This was the first explicit link between quantum computation and lattice problems, and it maps where any quantum attack on lattice cryptography would have to come from.",
    },
    {
      title: "QMA-completeness of the 2-local Hamiltonian problem",
      year: "2004",
      description:
        "With Julia Kempe and Alexei Kitaev, proved that estimating the ground-state energy of Hamiltonians made of two-qubit terms is QMA-complete, settling the last open case after 3-local. The paper gave an elementary proof and a perturbation-theory proof, and showed that adiabatic computation with 2-local qubit interactions is equivalent to standard quantum computation.",
    },
    {
      title: "Exponential separation for one-way quantum communication",
      year: "2010",
      description:
        "With Bo’az Klartag, answered a question open since Raz’s 1999 work: a single quantum message of O(log n) qubits can solve a partial function for which any classical randomised bounded-error protocol needs a polynomial number of bits. The result is an unconditional separation between quantum and classical communication, resting on no unproven hardness assumption.",
    },
    {
      title: "A multidimensional quantum factoring algorithm",
      year: "2023",
      description:
        "Proposed factoring n-bit integers with √n + 4 independent runs of a circuit of Õ(n^1.5) gates, using √n small primes and classical lattice reduction, under a number-theoretic heuristic. Each run is smaller and shallower than Shor’s circuit, but the original version needs O(n^1.5) qubits, a cost that Ragavan and Vaikuntanathan reduced to O(n log n) later in 2023.",
    },
  ],
  honors: [
    { year: "1997", name: "Marcus and Celia Maus Prize in Computer Science" },
    { year: "1999", name: "Wolf Foundation Prize for Excellence" },
    { year: "2000", name: "Tel Aviv University Prize for Excellence" },
    { year: "2003", name: "Best paper award, STOC 2003" },
    { year: "2004", name: "Yigal Alon Fellowship (2004–2007)" },
    { year: "2005", name: "Krill Prize for Excellence in Scientific Research" },
    { year: "2005", name: "Bergmann Memorial Research Award" },
    { year: "2005", name: "Raymond and Beverly Sackler Career Development Chair" },
    { year: "2006", name: "Best paper award, Eurocrypt 2006 (with P. Nguyen)" },
    { year: "2007", name: "Rector’s Excellence in Teaching Award, Tel Aviv University" },
    { year: "2008", name: "European Research Council Starting Grant" },
    { year: "2017", name: "Ruth and Irving Adler Expository Lecture, Institute for Advanced Study" },
    { year: "2018", name: "Gödel Prize" },
    { year: "2019", name: "Simons Investigator award" },
    { year: "Year not given", name: "ACM Fellow (listed on his homepage)" },
  ],
  publications: [
    { title: "Quantum Computation and Lattice Problems", year: "2003", venue: "arXiv cs/0304005", url: "https://arxiv.org/abs/cs/0304005" },
    { title: "The Complexity of the Local Hamiltonian Problem (with J. Kempe and A. Kitaev)", year: "2004", venue: "arXiv quant-ph/0406180", url: "https://arxiv.org/abs/quant-ph/0406180" },
    { title: "On Lattices, Learning with Errors, Random Linear Codes, and Cryptography", year: "2005", venue: "STOC 2005; Journal of the ACM 56(6), 2009; arXiv 2401.03703", url: "https://arxiv.org/abs/2401.03703" },
    { title: "Quantum One-Way Communication is Exponentially Stronger Than Classical Communication (with B. Klartag)", year: "2010", venue: "arXiv 1009.3640", url: "https://arxiv.org/abs/1009.3640" },
    { title: "The Learning with Errors Problem (invited survey)", year: "2010", venue: "CCC 2010", url: "https://courant.nyu.edu/~regev/papers/lwesurvey.pdf" },
    { title: "An Efficient Quantum Factoring Algorithm", year: "2023", venue: "arXiv 2308.06572; Journal of the ACM, 2025", url: "https://arxiv.org/abs/2308.06572" },
  ],
  legacy: [
    "The clearest legacy is a problem. Before 2005, lattice-based encryption existed but was clumsy, with public keys of size Õ(n⁴). Learning with errors gave cryptographers a single, simply stated assumption with a worst-case hardness guarantee, and a scheme with Õ(n²) keys. The EATCS citation for the 2018 Gödel Prize describes LWE as the foundation for countless later works, and Regev’s own 2010 survey already lists chosen-ciphertext secure encryption, oblivious transfer, identity-based encryption and leakage-resilient encryption built on it.",
    "A second legacy is in how cryptographers think about quantum attacks. The 2003 dihedral hidden subgroup paper and the quantum step in the LWE reduction both say precisely what a quantum computer would have to do to break lattices. That clarity is useful background for the NIST approval, on 13 August 2024, of two module-lattice standards, FIPS 203 and FIPS 204, alongside the hash-based FIPS 205, which does not use lattices.",
    "In quantum complexity, the 2004 paper with Kempe and Kitaev fixed the boundary of the local Hamiltonian problem at two-qubit interactions and offered a perturbation technique for analysing sums of Hamiltonians, which the authors suggested could be useful elsewhere. The same abstract states that adiabatic computation with 2-local qubit interactions is equivalent to standard quantum computation, which ties the result to the practical question of what interactions an adiabatic machine needs.",
    "His 2023 factoring paper showed that Shor’s algorithm is not the only efficient quantum route to factoring, and that a different route can use smaller circuits per run. Within two months, Ragavan and Vaikuntanathan had reduced its qubit count and made it tolerant of faulty runs, and the paper itself records an extension by Ekerå and Gärtner to discrete logarithms. Whether any of this changes the resources needed to break RSA in practice is, by Regev’s own statement in the abstract, not yet clear.",
  ],
  misconceptions: [
    {
      myth: "Regev’s 2023 algorithm makes factoring easier for quantum computers than Shor’s algorithm in every way.",
      fact: "Each run uses a smaller circuit, about n^1.5 gates against about n² for Shor, but it needs √n + 4 runs, the original version uses O(n^1.5) qubits rather than O(n), and correctness depends on an unproven heuristic. The abstract itself says it is not clear the method will lead to better physical implementations.",
    },
    {
      myth: "Learning with errors is proven to be secure against quantum computers.",
      fact: "The theorem shows that breaking LWE would give a quantum algorithm for worst-case lattice problems. That is strong evidence, because no such algorithm is known, but Regev’s 2010 survey calls LWE’s quantum resistance a conjecture. No lower bound proves it.",
    },
    {
      myth: "The 2003 paper showed that quantum computers can solve lattice problems.",
      fact: "It is a reduction. It shows that an algorithm for the dihedral hidden subgroup problem by coset sampling, or for average-case subset sum, would yield a quantum algorithm for unique SVP. None is reported in the sources we opened, and lattice cryptography is considered a candidate for post-quantum security.",
    },
  ],
  faq: [
    {
      q: "What is Oded Regev best known for?",
      a: "He is best known for defining the learning with errors (LWE) problem in a paper presented at STOC 2005 and published in the Journal of the ACM in 2009. The paper proved that solving LWE on average would give a quantum algorithm for hard lattice problems in the worst case, and it gave an efficient public-key cryptosystem based on LWE. It won the 2018 Gödel Prize. He is also known for a 2023 quantum factoring algorithm that runs smaller circuits than Shor’s, and for earlier quantum complexity results on lattices and local Hamiltonians.",
    },
    {
      q: "What is his nationality?",
      a: "None of the sources we opened for this profile, including his CV, short biography, homepage and the prize announcement, states his nationality, birth year or birthplace, so we do not give them. The sources do show where his career took place: education and early faculty years in Israel at Tel Aviv University, postdoctoral work in the United States at Princeton and Berkeley, two years in France at CNRS and ENS Paris, and New York University since 2012.",
    },
    {
      q: "What is learning with errors in one paragraph?",
      a: "You are given many random vectors a and, for each, the number ⟨a, s⟩ + e modulo p, where s is a secret vector and e is a small random error. The task is to find s. Without errors, Gaussian elimination solves it quickly. With errors, elimination amplifies the noise and fails, and the best known algorithms, according to Regev’s 2010 survey, take time exponential in the dimension n. That gap between easy without noise and hard with noise is what makes LWE useful for encryption.",
    },
    {
      q: "Why is the LWE hardness proof quantum?",
      a: "The reduction from worst-case lattice problems to LWE needs one quantum step. It uses an oracle that finds the closest lattice point to a target near the lattice. Classically, that only returns a point the algorithm already knows. Quantumly, the answer lets the algorithm erase a register reversibly and keep a superposition that can be turned into samples of short lattice vectors. The paper names making this step classical as its main open question, and notes that Chris Peikert later gave a classical reduction with some losses.",
    },
    {
      q: "How does his factoring algorithm differ from Shor’s?",
      a: "Shor raises one number to a large power modulo N and finds a period. Regev uses about √n small primes, squares them, and raises each to a short exponent of O(√n) bits, so the quantum circuit computes a product of many small numbers instead of one large power. Each run needs about n^1.5 gates instead of about n², but there are √n + 4 runs, and the outputs are combined by classical lattice reduction to find a non-trivial square root of 1 modulo N, which gives a factor.",
    },
    {
      q: "Does the 2023 algorithm threaten RSA sooner?",
      a: "Not on the evidence in the sources we opened. The abstract says it is currently not clear whether the algorithm can lead to improved physical implementations. The original version uses O(n^1.5) qubits, more than optimised versions of Shor, and the paper notes that hidden constants may make it inefficient for 2,048-bit numbers. Ragavan and Vaikuntanathan reduced the qubit count to O(n log n) and added noise tolerance, but none of the pages reports a hardware demonstration at cryptographic scale.",
    },
    {
      q: "Is his work connected to the NIST post-quantum standards?",
      a: "Indirectly. NIST approved FIPS 203 (from CRYSTALS-KYBER) and FIPS 204 (from CRYSTALS-Dilithium) on 13 August 2024, and both are described as module-lattice-based. The Gödel Prize citation credits LWE with founding a large body of later lattice work, and Regev’s 2010 survey describes ring-LWE as the efficient structured variant. We did not open the standards’ technical text, so we do not claim which exact problem each standard relies on.",
    },
    {
      q: "What was his 2010 result with Bo’az Klartag?",
      a: "They showed that one-way quantum communication can be exponentially more efficient than classical communication. Ran Raz had shown in 1999 that a two-round quantum protocol with O(log n) qubits can solve a partial function that needs polynomially many classical bits. Whether a single quantum message suffices had been open since. Klartag and Regev proved that it does, with the classical side measured, as in Raz’s result, against randomised bounded-error protocols.",
    },
  ],
  famousQuote: {
    text: "It is currently not clear if the algorithm can lead to improved physical implementations in practice.",
    source: "Oded Regev, abstract of “An Efficient Quantum Factoring Algorithm”, arXiv 2308.06572 (2023)",
  },
  related: [
    { label: "Lattice-based cryptography", href: "/dictionary/lattice-based-cryptography" },
    { label: "Post-quantum cryptography", href: "/dictionary/post-quantum-cryptography" },
    { label: "NIST post-quantum standards", href: "/learn/post-quantum-cryptography-nist-standards" },
    { label: "ML-KEM", href: "/dictionary/ml-kem" },
    { label: "Shor’s algorithm", href: "/algorithms/shors-algorithm" },
    { label: "Hidden subgroup problem", href: "/dictionary/hidden-subgroup-problem" },
    { label: "QMA", href: "/dictionary/qma" },
    { label: "Adiabatic quantum computation", href: "/algorithms/adiabatic-quantum-computation" },
    { label: "Lattice problems lab", href: "/lattice-problems-lab" },
    { label: "Shor resource lab", href: "/shor-resource-lab" },
  ],
  relatedPeople: ["peter-shor", "julia-kempe", "alexei-kitaev"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Oded Regev, short biography (Courant Institute)",
      url: "https://cims.nyu.edu/~regev/shortbio.html",
      note: "Current NYU Courant professorship, earlier Tel Aviv and CNRS/ENS Paris positions, 2001 Ph.D. from Tel Aviv, Gödel Prize 2018, STOC 2003 and Eurocrypt 2006 best papers, ERC grant 2008, Simons Investigator 2019, and the credit for LWE and Gaussian measures.",
    },
    {
      title: "Oded Regev, short CV (PDF)",
      url: "https://cims.nyu.edu/~regev/shortcv.pdf",
      note: "Dated positions 2001–2012, degrees and advisor Yossi Azar, dated honours from 1993 to 2018, grants with amounts, students, postdocs, editorial and programme committee service. It gives no birth date, birthplace or citizenship.",
    },
    {
      title: "Oded Regev homepage, Courant Institute",
      url: "https://cims.nyu.edu/~regev/",
      note: "Title of Silver Professor, ACM Fellow listing, Simons Investigator 2019, journal version of the factoring paper (J. ACM 2025), surveys and tutorials, and the recent computational biology papers and lab news.",
    },
    {
      title: "2018 Gödel Prize announcement (EATCS)",
      url: "https://eatcs.org/index.php/component/content/article/1-news/2670-2018-godel-prize",
      note: "Prize paper and journal details (J. ACM 56(6), 2009; STOC 2005), the citation’s description of LWE, the USD 5,000 prize, presentation at ICALP 2018 in Prague on 9–13 July, and the committee members.",
    },
    {
      title: "On Lattices, Learning with Errors, Random Linear Codes, and Cryptography (arXiv 2401.03703)",
      url: "https://arxiv.org/abs/2401.03703",
      note: "Abstract and full text (PDF): LWE definition, Theorem 1.1 with αp > 2√n and the Õ(n/α) factor, the cryptosystem’s parameters and sizes, why one step is quantum, Peikert’s later classical reduction, and the link to parity with noise and random codes.",
    },
    {
      title: "Quantum Computation and Lattice Problems (arXiv cs/0304005)",
      url: "https://arxiv.org/abs/cs/0304005",
      note: "Posting date 1 April 2003 and the abstract’s claims: unique SVP from the dihedral hidden subgroup problem via coset sampling, and the quantum reduction from Θ(n^2.5)-unique-SVP to average-case subset sum.",
    },
    {
      title: "The Complexity of the Local Hamiltonian Problem (arXiv quant-ph/0406180)",
      url: "https://arxiv.org/abs/quant-ph/0406180",
      note: "Authors Kempe, Kitaev and Regev, posting date 24 June 2004, QMA-completeness of 2-local Hamiltonians, the two proofs including the perturbation technique, and the equivalence of 2-local adiabatic computation with standard quantum computation.",
    },
    {
      title: "Quantum One-Way Communication is Exponentially Stronger Than Classical Communication (arXiv 1009.3640)",
      url: "https://arxiv.org/abs/1009.3640",
      note: "Authors Klartag and Regev, posting date 19 September 2010, Raz’s 1999 two-round protocol with O(log n) qubits as background, and the one-way separation result and subject classes.",
    },
    {
      title: "The Learning with Errors Problem, invited survey for CCC 2010 (PDF)",
      url: "https://courant.nyu.edu/~regev/papers/lwesurvey.pdf",
      note: "Toy mod 17 example, why elimination fails with errors, best known LWE algorithms and their costs, applications, ring-LWE efficiency, the status of quantum hardness as a conjecture, and the open questions as of 2010.",
    },
    {
      title: "An Efficient Quantum Factoring Algorithm (arXiv 2308.06572)",
      url: "https://arxiv.org/abs/2308.06572",
      note: "Abstract (wording checked on the v1 page) and full text: Õ(n^1.5) gates, √n + 4 runs, the heuristic assumption, the choice of √n small primes, the lattice of exponents, O(n^1.5) qubits, and the closing sentence quoted in this profile.",
    },
    {
      title: "Space-Efficient and Noise-Robust Quantum Factoring (arXiv 2310.00899)",
      url: "https://arxiv.org/abs/2310.00899",
      note: "Ragavan and Vaikuntanathan’s follow-up: posting date 2 October 2023, O(n log n) qubits and O(n^1.5 log n) gates, Fibonacci exponents after Kaliski, tolerance of corrupted runs, and the cited gate and qubit counts for Shor.",
    },
    {
      title: "NIST: Announcing approval of three Federal Information Processing Standards for post-quantum cryptography",
      url: "https://www.nist.gov/news-events/news/2024/08/announcing-approval-three-federal-information-processing-standards-fips",
      note: "Approval date 13 August 2024, the titles of FIPS 203, 204 and 205, the algorithms each is derived from, and which two are module-lattice-based.",
    },
  ],
};
