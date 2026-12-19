import type { Person } from "../people";

export const person: Person = {
  slug: "peter-shor",
  name: "Peter Shor",
  born: "1959",
  birthplace: "New York City, New York, United States",
  nationality: "American",
  field: "Applied mathematics and theoretical computer science: algorithms, quantum computation and quantum information",
  affiliations: [
    "Mathematical Sciences Research Institute, Berkeley (postdoctoral fellow, 1985–1986)",
    "AT&T Bell Laboratories, Murray Hill, New Jersey (1986–1996)",
    "AT&T Laboratories, Florham Park, New Jersey (1996–2003)",
    "Massachusetts Institute of Technology (Morss Professor of Applied Mathematics, from 2003)",
  ],
  era: "algorithms",
  shortBio:
    "MIT applied mathematician whose 1994 quantum algorithms for factoring and discrete logarithms, and 1995–1996 work on error correction, shaped quantum computing.",
  whyTheyMatter:
    "Peter Shor did two things that changed how the world looked at quantum computers. In 1994, while at AT&T Bell Laboratories, he showed that a quantum computer could factor integers and compute discrete logarithms in a number of steps polynomial in the size of the input. Those two problems underpin widely used public-key cryptography, so the result turned a curiosity into a security question. Then, in 1995 and 1996, he showed that quantum information can be protected by error-correcting codes and that a computation can run on encoded data while tolerating small errors in every gate. That answered the strongest objection to the whole idea, that fragile quantum states could never survive a long calculation. Most plans for a useful quantum computer still rest on both results.",
  life: [
    { year: "1959", event: "Born on 14 August in New York City. His father was a Navy officer who later worked as a naval architect; his mother was a psychologist." },
    { year: "1973", event: "The family moves to Mill Valley, California, where he attends middle school and then Tamalpais High School." },
    { year: "1977", event: "Graduates from high school, ranks third in the USA Mathematical Olympiad and wins a silver medal (30 of 42 points) at the International Mathematical Olympiad in Belgrade, where the US team places first." },
    { year: "1978", event: "As a Caltech student, becomes a Putnam Fellow, one of the top five individuals in the William Lowell Putnam competition held on 2 December." },
    { year: "1981", event: "Earns a BA in mathematics from Caltech and submits an undergraduate paper on Latin squares to the Journal of Combinatorial Theory (published 1982)." },
    { year: "1985", event: "Completes a PhD in applied mathematics at MIT under F. Thomson Leighton, with the thesis “Random planar matching and bin packing”." },
    { year: "1985–1986", event: "Holds a one-year postdoctoral fellowship at the Mathematical Sciences Research Institute in Berkeley, California." },
    { year: "1986", event: "Joins AT&T Bell Laboratories in Murray Hill, New Jersey, to work on combinatorics and the theory of computation." },
    { year: "1994", event: "Presents “Algorithms for quantum computation: discrete logarithms and factoring” at the 35th Symposium on Foundations of Computer Science (FOCS) in Santa Fe, New Mexico." },
    { year: "1995", event: "Publishes a quantum error-correcting scheme for quantum memory in Physical Review A (received 17 May) and posts the full factoring paper on arXiv on 31 August." },
    { year: "1996", event: "Posts “Good quantum error-correcting codes exist” with Robert Calderbank (January) and “Fault-tolerant quantum computation” (May); moves to AT&T Laboratories in Florham Park, New Jersey." },
    { year: "1997", event: "The factoring and discrete logarithm paper appears in SIAM Journal on Computing, volume 26, pages 1484–1509." },
    { year: "1998–1999", event: "Receives the Rolf Nevanlinna Prize (1998), the Gödel Prize (1999) and a MacArthur Fellowship (1999)." },
    { year: "2000", event: "With John Preskill, posts a simple proof that the BB84 quantum key distribution protocol is secure, later published in Physical Review Letters." },
    { year: "2003", event: "Leaves AT&T for MIT, where he becomes Henry Adams Morss and Henry Adams Morss, Jr. (1934) Professor of Applied Mathematics." },
    { year: "2022", event: "On 22 September is named a winner of the 2023 Breakthrough Prize in Fundamental Physics, shared with Charles Bennett, Gilles Brassard and David Deutsch." },
  ],
  story: [
    {
      heading: "A mathematician from school onwards",
      paras: [
        "Peter Williston Shor was born in New York City on 14 August 1959. The MacTutor biography at the University of St Andrews, the most detailed account we opened, records that his father, Will Shor, was a Navy officer who later became a naval architect, and that his mother, Joan Bopp, was a psychologist. In 1973 the family moved to Mill Valley, California, where Shor went to middle school and then to Tamalpais High School, graduating in 1977.",
        "His talent showed early and publicly. A strong score on the Annual High School Mathematics Examination led to the 1977 USA Mathematical Olympiad, where he ranked third in the country and won a place on the US team for that year’s International Mathematical Olympiad in Belgrade. The American team finished first, and Shor scored 30 out of 42 points, a silver medal.",
        "At the California Institute of Technology the pattern continued. In the Putnam competition held on 2 December 1978, Caltech’s team placed fifth and Shor was one of the five top individuals, a Putnam Fellow. MacTutor notes that he considered physics but disliked laboratory courses, so he majored in mathematics. He still took a good deal of quantum physics: “As an undergraduate at Caltech I took a lot of quantum physics,” he is quoted as saying.",
        "He graduated with a BA in mathematics in 1981. On 26 June that year he submitted a paper on Latin squares, grids in which every symbol appears once in each row and column, to the Journal of Combinatorial Theory; it appeared in 1982. Combinatorics was his first research home, and MIT’s directory still lists it among his interests.",
      ],
    },
    {
      heading: "MIT, bin packing and Bell Labs",
      paras: [
        "For graduate school Shor went to MIT, where, MacTutor records, he took courses in algorithms, cryptography and number theory. He later said all three were needed for his best-known result, though he had not chosen them with any plan: “Really you needed all of these courses to discover the factoring algorithms.”",
        "His adviser was F. Thomson Leighton, and his 1985 thesis was titled “Random planar matching and bin packing”. Bin packing asks how to fit items of different sizes into as few fixed-size bins as possible. Because the best packing is believed hard to find, researchers analyse simple rules that pack items as they arrive and ask how much space those rules waste on average. In March 1985 Shor submitted a paper on the average-case analysis of on-line bin packing algorithms to Combinatorica. Precise probabilistic analysis of algorithms remained a strand of his work; MacTutor records an INFORMS Computing Society Prize in 2007.",
        "MIT’s directory and MIT News both record a one-year postdoctoral fellowship at the Mathematical Sciences Research Institute (MSRI) after the PhD; MacTutor places it in Berkeley in 1985–1986. In 1986 he joined AT&T Bell Laboratories in Murray Hill, New Jersey, continuing, in MacTutor’s words, his research in combinatorics and the theory of computation. In 1996, after AT&T split into three companies, he moved to AT&T Laboratories in Florham Park, New Jersey. He stayed until 2003, when he returned to MIT as the Henry Adams Morss and Henry Adams Morss, Jr. (1934) Professor of Applied Mathematics, the chair he holds today.",
      ],
    },
    {
      heading: "How a combinatorialist found quantum computing",
      paras: [
        "Shor did not set out to work on quantum computers. According to his MacTutor biography, which draws on a CERN interview, the first time he remembers hearing about the subject was a late-1980s Bell Labs talk by Charles Bennett on quantum key distribution, the use of quantum states to share a secret key whose interception can be detected.",
        "The decisive moment came later. “The turning point for me was when Umesh Vazirani visited the Bell Labs,” Shor said. Vazirani spoke about his work with Ethan Bernstein on quantum complexity theory, which compares the power of quantum and ordinary probabilistic computers in a formal way. That framework placed quantum computing inside computational complexity, Shor’s own field.",
        "Progress was still slow. “I have to admit that I didn’t get very far until I read Dan Simon’s paper,” he is quoted as saying. Daniel Simon’s paper, “On the power of quantum computation”, introduced what is now called Simon’s problem: a black-box function gives the same output on pairs of inputs that differ by a fixed hidden string. A classical computer needs a very large number of queries to find that string, but a quantum computer can query the function on a superposition of inputs and use interference to extract information about it with relatively few.",
        "Simon’s hidden string is a kind of hidden periodicity. Shor saw that the problem at the heart of factoring, finding the period of a repeating sequence of numbers, has the same flavour with ordinary arithmetic in place of bit strings, and that a quantum version of the Fourier transform could expose it. He presented the result at the 35th Symposium on Foundations of Computer Science in Santa Fe in 1994, as “Algorithms for quantum computation: discrete logarithms and factoring”. Its abstract, quoted by MacTutor, says the paper “gives Las Vegas algorithms for finding discrete logarithms and factoring integers on a quantum computer.” A Las Vegas algorithm is randomised but never returns a wrong answer; at worst it fails and is run again. Thirty years later, in 2024, the paper received the FOCS Test of Time Award.",
      ],
    },
    {
      heading: "From factoring to finding a period",
      paras: [
        "Shor’s algorithm never attacks factoring head on. It converts factoring into a different question that a quantum computer handles well, and the conversion uses only school-level number theory.",
        "Let N be the number to factor and pick a whole number a between 2 and N − 1 that shares no factor with N. List the powers a, a², a³ and so on, keeping only the remainder after dividing by N. Because there are only N possible remainders, the list must repeat, and it cycles back to 1. The smallest positive r with aʳ leaving remainder 1 is the period, or order, of a modulo N.",
        "If r is even, then aʳ − 1 = (a^(r/2) − 1)(a^(r/2) + 1) is a multiple of N. Unless a^(r/2) is one less than a multiple of N, neither bracket alone is a multiple of N, so each shares a factor with N, and Euclid’s algorithm for the greatest common divisor (gcd) finds it quickly on an ordinary computer. For a random a this works with reasonable probability; if it fails, one tries another a.",
        "All the difficulty is in finding r. For a number with hundreds of digits the period can be astronomically long, and no efficient classical method for computing it is known. The reduction from factoring to period finding was known in number theory; Shor’s contribution was an efficient quantum way to find the period.",
      ],
      table: {
        caption: "Powers modulo N for the small examples on this page (each entry is the remainder after dividing by N)",
        head: ["N and base a", "Powers a¹, a², a³ ... modulo N", "Period r", "a^(r/2) mod N", "Result"],
        rows: [
          ["N = 15, a = 7", "7, 4, 13, 1, 7, 4, 13, 1", "4", "4", "gcd(3, 15) = 3 and gcd(5, 15) = 5"],
          ["N = 15, a = 4", "4, 1, 4, 1", "2", "4", "gcd(3, 15) = 3 and gcd(5, 15) = 5"],
          ["N = 15, a = 14", "14, 1, 14, 1", "2", "14 (one less than 15)", "fails: gcd(13, 15) = 1 and gcd(15, 15) = 15"],
          ["N = 21, a = 2", "2, 4, 8, 16, 11, 1", "6", "8", "gcd(7, 21) = 7 and gcd(9, 21) = 3"],
        ],
      },
      worked: {
        title: "Worked example: factoring 15 and 21 once the period is known",
        steps: [
          "N = 15, a = 7. Powers of 7 modulo 15: 7; 49 = 3 × 15 + 4, remainder 4; 4 × 7 = 28, remainder 13; 13 × 7 = 91 = 6 × 15 + 1, remainder 1. So r = 4.",
          "r is even, and a^(r/2) = 7² leaves remainder 4, which is not 14, so the method should succeed.",
          "Brackets: 4 − 1 = 3 and 4 + 1 = 5. gcd(3, 15) = 3 and gcd(5, 15) = 5, and 3 × 5 = 15.",
          "N = 21, a = 2. Powers of 2 modulo 21: 2, 4, 8, 16, then 32 leaves 11, then 22 leaves 1. So r = 6, and a^(r/2) = 2³ = 8.",
          "Brackets 7 and 9 give gcd(7, 21) = 7 and gcd(9, 21) = 3, and 7 × 3 = 21.",
          "A bad choice: N = 15, a = 14 has r = 2, and 14 is one less than 15, so the brackets give only 1 and 15. One simply tries a different a.",
        ],
      },
    },
    {
      heading: "Why a quantum computer finds the period",
      paras: [
        "The quantum part uses two registers. The first is put into an equal superposition of every whole number x from 0 to Q − 1, where Q is a power of two; a common textbook choice is a Q between N² and 2N². A reversible arithmetic circuit then writes aˣ modulo N into the second register for all x at once. This modular exponentiation is the most expensive part in practice, but conceptually it is repeated multiplication.",
        "If the second register is now measured and shows, say, 4 (for N = 15, a = 7), the first register collapses to all x that give remainder 4: x = 2, 6, 10, 14 and so on, spaced exactly r apart. The period is now an even spacing in the state, but measuring x directly would give one random value with a random offset, revealing nothing.",
        "The quantum Fourier transform solves this. Applied to an evenly spaced comb with spacing r in a register of size Q, it produces a state concentrated on multiples of Q/r: contributions from the teeth of the comb add up there and cancel almost everywhere else. The random offset changes only phases, not where the peaks sit. A measurement then gives a value near a multiple of Q/r, and a classical method called continued fractions recovers r.",
        "In the words of Shor’s abstract, the algorithms “take a number of steps polynomial in the input size, e.g., the number of digits of the integer to be factored.” Polynomial does not mean cheap, though: the arithmetic needs many qubits and very long gate sequences, which is why the resource estimates discussed below still approach a million physical qubits.",
      ],
      worked: {
        title: "Worked example: reading the period from the Fourier peaks for N = 15",
        steps: [
          "N² = 225 and 2N² = 450, so take Q = 256, an 8-qubit first register.",
          "With a = 7, r = 4. The peaks sit at multiples of Q/r = 64: outcomes 0, 64, 128 and 192. Because 4 divides 256 exactly, each has probability 1/4 and every other outcome has probability 0.",
          "Outcome 192: 192/256 = 3/4, denominator 4. Check 7⁴ mod 15 = 1. Success. Outcome 64: 64/256 = 1/4, also denominator 4. Success.",
          "Outcome 128: 128/256 = 1/2, denominator 2. But 7² mod 15 = 4, not 1, so 2 is only a divisor of r. Repeat the run.",
          "Outcome 0 gives no information. So one run gives r directly with probability 2/4 = 1/2, and a few runs almost always suffice.",
        ],
      },
    },
    {
      heading: "Discrete logarithms and what the paper claimed",
      paras: [
        "The paper contained a second algorithm, for discrete logarithms. Fix a prime p and a number g; given y, find the exponent x for which gˣ leaves remainder y when divided by p. Going from x to y is easy, going back appears hard classically, and Shor showed that a closely related quantum procedure, again built on Fourier sampling and interference, finds x efficiently.",
        "The full version, posted on arXiv on 31 August 1995 and revised on 29 January 1996, is measured in tone. Its abstract recalls the belief that a digital computer can simulate any physical computing device with at most polynomial slowdown, and adds: “This may not be true when quantum mechanics is taken into consideration.” It calls factoring and discrete logarithms problems “generally thought to be hard on a classical computer” that “have been used as the basis of several proposed cryptosystems,” and presents “efficient randomized algorithms” for “a hypothetical quantum computer.” No machine capable of running them on meaningful inputs existed, and none was claimed.",
        "The journal version appeared in SIAM Journal on Computing, volume 26 (1997), pages 1484–1509, and won the 1999 Gödel Prize for outstanding journal papers in theoretical computer science. The committee’s description, on the ACM SIGACT site, notes that widely used public-key cryptosystems rely on these problems being hard, so large quantum computers would threaten them, and that the paper’s influence reached beyond public-key cryptography.",
      ],
    },
    {
      heading: "The objection that quantum computers could never work",
      paras: [
        "By 1995 there was a strong reason to build a quantum computer and an equally strong reason to doubt that one could be built. The American Physical Society’s Landmarks article on quantum error correction, by David Lindley, recalls that some researchers thought the enterprise infeasible: a qubit keeps its quantum state only while isolated, and critics argued it could not be preserved long enough to finish a calculation.",
        "This loss is called decoherence. Stray fields, vibrations and nearby atoms leak information about a qubit into its surroundings, and the delicate phase relationship between the 0 and 1 parts of a superposition fades. Factoring needs that relationship to survive a very large number of operations.",
        "Classical computers fight noise with redundancy, for example storing each bit three times and taking a majority vote. Three obstacles seemed to block a quantum version. An unknown quantum state cannot be copied. Measuring a qubit to check it collapses its superposition. And quantum errors are continuous, small rotations by any angle, so there seem to be infinitely many errors to fix.",
        "Shor’s paper in Physical Review A, received on 17 May 1995, addressed all three. Its abstract notes that decoherence limits how long a quantum computation can run, and proposes to protect stored information, assuming decoherence acts independently on each bit, through “a quantum analog of errorcorrecting codes.” MIT News later summarised the achievement as showing that errors could be isolated and fixed without disturbing the encoded qubit. David DiVincenzo, then at IBM, told the Landmarks article: “Shor’s work was revelatory.”",
      ],
    },
    {
      heading: "The nine-qubit code",
      paras: [
        "Shor’s code spreads the state of one qubit across nine physical qubits linked by entanglement, arranged, as the Landmarks article describes, in three groups of three. Inside each group the qubits act like a classical repetition code, guarding against a bit flip, in which 0 and 1 swap on one qubit. Across the groups the same idea is used again in a rotated basis, guarding against a phase flip, in which the relative sign between the 0 and 1 parts changes.",
        "The way round the measurement problem is to measure only relationships, never values. Checking whether two qubits agree, without asking what either is, reveals a flip but nothing about the stored superposition; the Landmarks article compares it to learning whether two spins point the same way without learning which way. These parity checks, now called syndrome measurements, locate the faulty qubit or group, and a correcting operation restores it.",
        "Continuous errors stop being a problem for a subtle reason. Any small error on one qubit is a combination of no error, a bit flip, a phase flip, or both. Measuring the syndrome forces the state into one of these cases, each of which is correctable, so a code that fixes bit and phase flips on any one qubit fixes every possible error on that qubit.",
        "The code has limits. Two errors in the same group can fool the vote, it assumes independent errors, and the 1995 paper concerns storage, not computation. In 1996 Andrew Steane at Oxford published a related analysis needing only seven qubits, and the first experimental demonstration of quantum error correction, by Cory and colleagues, appeared in Physical Review Letters in 1998, both as recorded by the Landmarks article.",
      ],
      worked: {
        title: "Worked example: how much the inner repetition step helps",
        steps: [
          "Suppose each qubit independently suffers a bit flip with probability p = 0.01, and look at one group of three.",
          "The vote fails if two or three qubits flip: 3 × p² × (1 − p) + p³ = 3 × 0.0001 × 0.99 + 0.000001 = 0.000297 + 0.000001 = 0.000298.",
          "An unprotected qubit fails with probability 0.01, so the error rate falls by a factor of about 0.01 / 0.000298 ≈ 34.",
          "If p were 0.5, the three-qubit vote would fail half the time, no better than nothing. Correction pays only below some physical error rate, the idea later formalised as the threshold theorem.",
        ],
      },
    },
    {
      heading: "Good quantum codes exist: the work with Calderbank",
      paras: [
        "The nine-qubit code shows quantum error correction is possible, but it spends nine qubits to protect one against a single error. Can quantum codes protect many qubits against many errors without the overhead exploding? Shor and Robert Calderbank answered in “Good Quantum Error-Correcting Codes Exist”, posted on arXiv on 3 January 1996 and revised on 18 April; its DOI places it in Physical Review A, volume 54.",
        "The paper defines a quantum code as an encoding of k qubits into a subspace of n qubits from which the original state can be faithfully reconstructed even if any t of the n qubits suffer arbitrary decoherence, independent or not. It proves that such codes exist with asymptotic rate k/n = 1 − 2H(2t/n), where H is the binary entropy function, and gives upper bounds on what any code can achieve.",
        "The construction builds a quantum code from two nested classical linear codes, one handling bit flips and the other, in the rotated basis, phase flips. Classical coding theory was mature, so the quantum field gained a large supply of codes at once. With Steane’s parallel work the family became known as Calderbank-Shor-Steane (CSS) codes, the name used in Shor and Preskill’s 2000 security proof. The surface code that both of Gidney’s factoring estimates assume has this structure, with its checks split cleanly into bit-flip and phase-flip checks.",
      ],
      worked: {
        title: "Worked example: the Calderbank–Shor rate 1 − 2H(2t/n)",
        steps: [
          "Binary entropy: H(x) = −x log₂ x − (1 − x) log₂(1 − x).",
          "To correct errors on 1 percent of the qubits, t/n = 0.01, so 2t/n = 0.02.",
          "H(0.02) ≈ 0.02 × 5.644 + 0.98 × 0.0291 ≈ 0.1129 + 0.0286 ≈ 0.141.",
          "Rate = 1 − 2 × 0.141 ≈ 0.717: about 72 logical qubits per 100 physical ones.",
          "At t/n = 0.05, H(0.1) ≈ 0.469 and the rate is 1 − 0.938 ≈ 0.062, about 6 per 100.",
          "The rate reaches zero when H(2t/n) = 1/2, near 2t/n ≈ 0.11, that is t/n ≈ 0.055. Beyond that this guarantee gives nothing.",
        ],
      },
    },
    {
      heading: "Computing on encoded data: fault tolerance",
      paras: [
        "Codes protect information that is stored or sent, but a computer must also process it with imperfect gates, and the circuits that measure syndromes are themselves built from faulty gates. A careless correction step can turn one error into many. Shor tackled this in “Fault-tolerant quantum computation”, posted on arXiv on 14 May 1996 and revised on 6 March 1997.",
        "The abstract sets out the starting point. Without protection, a circuit of t gates tolerates only about O(1/t) inaccuracy and decoherence per gate, because errors simply accumulate. Shor showed how to build a polynomial-size circuit for any t-gate computation that tolerates about O(1/(log t)^c) error per gate, for some constant c, by using quantum error-correcting codes to carry out the computation itself rather than only to protect data.",
        "The design principle is that no single faulty component, gate, helper qubit or measurement, may create more errors inside one encoded block than the code can correct. A direct check that routes many qubits of a block through one shared helper breaks that rule, so a fault-tolerant scheme replaces each step with a version that keeps errors contained.",
        "Later work pushed this further: by nesting codes inside codes, called concatenation, the tolerable error per gate can be a constant independent of the computation’s length, a result known as the threshold theorem. The Landmarks article describes fault-tolerant methods based on Shor’s and Steane’s work as expected to be a necessary design element of any practical large-scale quantum computer, and the 1998 Nevanlinna Prize citation, as quoted by MacTutor, credited Shor with having “led a major assault on error correction and fault tolerance” since 1994.",
      ],
      table: {
        caption: "Allowed error per gate for t = 1,000,000 gates (illustrative: the abstract does not fix the constant c, so c = 2 is used for scale)",
        head: ["Scheme", "Allowed error per gate scales as", "Value for t = 10⁶"],
        rows: [
          ["No error correction", "1/t", "1/1,000,000 = 0.000001"],
          ["Shor 1996, with c = 2", "1/(log₂ t)²", "1/(19.93)² ≈ 1/397 ≈ 0.0025"],
          ["Threshold theorem (later work)", "a constant, independent of t", "a fixed threshold value"],
        ],
      },
    },
    {
      heading: "Proving quantum key distribution secure",
      paras: [
        "Shor’s path into the field began with a talk on quantum key distribution, and in 2000 he returned to it. The BB84 protocol of Bennett and Brassard, from 1984, lets two parties build a secret key by sending single quantum states in randomly chosen bases; an eavesdropper who measures them disturbs them and can be detected. Turning that intuition into a proof against every possible attack was hard.",
        "With John Preskill, Shor posted “Simple Proof of Security of the BB84 Quantum Key Distribution Protocol” on 1 March 2000, revised on 12 May; its DOI places it in Physical Review Letters, volume 85, page 441. First they describe a protocol based on entanglement purification, distilling nearly perfect entangled pairs from noisy ones, whose security follows from techniques in an earlier proof by Lo and Chau. Then they show that its security implies the security of BB84 itself.",
        "The bridge is Shor’s own code family. The purification protocol uses CSS codes, and their separation of bit-flip and phase-flip checks means, as the abstract puts it, that the need for quantum computation in the Lo-Chau protocol disappears. The proof therefore covers the simple prepare-and-measure scheme real systems use. Codes built to protect a quantum computer turned out to be the right language for proving that a communication scheme leaks no useful information.",
      ],
    },
    {
      heading: "From factoring 15 to million-qubit estimates",
      paras: [
        "For years the algorithm existed only on paper. An early experimental run, by a team whose authors included Lieven Vandersypen as first author and Isaac Chuang, was posted on arXiv on 30 December 2001 with a Nature DOI. They factored 15 into 3 and 5 using seven spin-1/2 nuclei in a molecule, controlled by room-temperature liquid-state nuclear magnetic resonance. Their abstract notes that a demonstration had “proved elusive” until then, frames the work as showing techniques for precise control and modelling of complex quantum systems, and does not claim a route to large numbers.",
        "For security, the question is how large a fault-tolerant machine must be to factor a 2048-bit RSA number. In 2019 Craig Gidney and Martin Ekerå estimated about 20 million noisy qubits for about eight hours. On 21 May 2025 Gidney posted a revised analysis estimating fewer than one million noisy qubits for less than a week, with the same assumptions: a square grid with nearest-neighbour connections, a 0.1 percent gate error rate, a 1 microsecond surface code cycle and a 10 microsecond reaction time.",
        "The 2025 abstract credits most of the saving to approximate residue arithmetic, storing idle logical qubits in yoked surface codes, and magic state cultivation, which needs less space than older distillation. The longer runtime comes mainly from more Toffoli gates and fewer magic state factories, though the Toffoli count is still more than a hundred times lower than a 2024 approach by Chevignard, Fouque and Schrottenloher. These are estimates for a hypothetical machine, which Gidney frames as inputs to planning the move to quantum-safe cryptography.",
        "Shor told MIT News in 2022 that in the early days “people thought it would remain theoretical forever,” and predicted: “In five or 10 years, we could be at the start of a Moore’s Law” for quantum computing.",
      ],
      table: {
        caption: "Dated milestones for Shor’s factoring algorithm, from the papers we opened",
        head: ["Date", "Work", "Target", "Qubits", "Time or status"],
        rows: [
          ["1994", "Shor, FOCS paper (Santa Fe)", "any integer N", "not specified (hypothetical machine)", "polynomial number of steps"],
          ["Dec 2001", "Vandersypen et al., liquid-state NMR", "15 = 3 × 5", "7 nuclear spins", "demonstrated"],
          ["May 2019", "Gidney and Ekerå estimate", "2048-bit RSA", "about 20 million noisy qubits", "about 8 hours (estimate)"],
          ["May 2025", "Gidney estimate", "2048-bit RSA", "fewer than 1 million noisy qubits", "less than a week (estimate)"],
        ],
      },
      worked: {
        title: "Worked example: trading qubits for time between the 2019 and 2025 estimates",
        steps: [
          "2019: about 20,000,000 qubits for about 8 hours, so about 20,000,000 × 8 = 160,000,000 qubit-hours.",
          "2025: fewer than 1,000,000 qubits for less than a week, and a week is 7 × 24 = 168 hours, so at most 1,000,000 × 168 = 168,000,000 qubit-hours.",
          "The qubit count falls by a factor of at least 20, while the time limit rises by a factor of 168 / 8 = 21.",
          "The qubit-hours are of the same order: the 2025 design mainly trades space for time, aiming at a smaller but slower machine.",
        ],
      },
    },
    {
      heading: "Recognition",
      paras: [
        "MIT named him winner of the 2022–2023 James R. Killian Jr. Faculty Achievement Award in May 2022. The citation, quoted in his MIT directory entry, states that “quantum computing exists today, in practice, because of Peter Shor.” On 22 September 2022 he was announced as a winner of the 2023 Breakthrough Prize in Fundamental Physics, a $3 million prize shared with David Deutsch, Charles Bennett and Gilles Brassard “for foundational work in the field of quantum information.” MIT physicist Alan Guth, who phoned him with the news, told MIT News: “His algorithms took the world by surprise, and ignited the field of quantum computing.”",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Shor’s algorithm for factoring and discrete logarithms",
      year: "1994",
      description:
        "Presented at FOCS 1994 and published in SIAM Journal on Computing in 1997, the algorithm factors integers and computes discrete logarithms on a quantum computer in a number of steps polynomial in the number of digits. It reduces factoring to finding the period of modular exponentiation and finds that period with a quantum Fourier transform. Because widely used public-key cryptosystems depend on these problems being hard, the result made quantum computing a security concern.",
    },
    {
      title: "The nine-qubit error-correcting code",
      year: "1995",
      description:
        "Published in Physical Review A in 1995, this scheme spreads one qubit across nine entangled qubits in three groups of three. Parity checks reveal whether a bit flip or phase flip has occurred without measuring the stored superposition, and a correction restores it. It showed that the no-copying and measurement objections to quantum redundancy could be overcome, at least for errors striking qubits independently.",
    },
    {
      title: "Calderbank–Shor codes (the CSS family)",
      year: "1996",
      description:
        "With Robert Calderbank, Shor proved that quantum codes can protect k qubits inside n against arbitrary errors on any t of them with asymptotic rate 1 − 2H(2t/n). The construction builds quantum codes from pairs of nested classical codes, one for bit flips and one for phase flips. With Steane’s work this became the Calderbank-Shor-Steane family, the structure of the surface code and many other codes used today.",
    },
    {
      title: "Fault-tolerant quantum computation",
      year: "1996",
      description:
        "Shor showed how to run any t-gate quantum computation on encoded qubits so that the allowed error per gate falls only as about 1/(log t)^c rather than 1/t. The method uses error-correcting codes for the computation itself, with every step designed so that a single faulty component cannot spread errors beyond what the code corrects. It is one of the foundations of the later threshold theorem.",
    },
    {
      title: "Security proof for BB84 quantum key distribution",
      year: "2000",
      description:
        "With John Preskill, Shor gave a short proof that the BB84 protocol is secure. They reduce BB84 to an entanglement-purification protocol whose security follows from the Lo–Chau argument, and use the structure of CSS codes to show that no quantum computer is needed to run it. The proof applies to the simple prepare-and-measure scheme used in practical quantum key distribution.",
    },
  ],
  honors: [
    { year: "1977", name: "Silver medal, International Mathematical Olympiad, Belgrade" },
    { year: "1978", name: "Putnam Fellow, William Lowell Putnam Mathematical Competition" },
    { year: "1998", name: "Rolf Nevanlinna Prize" },
    { year: "1998", name: "International Quantum Communication Award" },
    { year: "1998", name: "Dickson Prize in Science, Carnegie Mellon University (MIT gives 1998; MacTutor gives 1999)" },
    { year: "1999", name: "Gödel Prize, for the SIAM Journal on Computing paper on factoring and discrete logarithms" },
    { year: "1999", name: "MacArthur Foundation Fellowship" },
    { year: "2002", name: "King Faisal International Prize in Science; elected to the National Academy of Sciences" },
    { year: "2007", name: "Caltech Distinguished Alumni Award; INFORMS Computing Society Prize" },
    { year: "2011", name: "Fellow, American Academy of Arts and Sciences" },
    { year: "2017", name: "Dirac Medal, International Centre for Theoretical Physics; IEEE Information Theory Society Paper Award" },
    { year: "2018", name: "Micius Quantum Prize; IEEE Eric E. Sumner Award" },
    { year: "2019", name: "BBVA Foundation Frontiers of Knowledge Award; Fellow, Association for Computing Machinery" },
    { year: "2020", name: "Member, National Academy of Engineering" },
    { year: "2022", name: "James R. Killian Jr. Faculty Achievement Award, MIT; Fellow, American Mathematical Society; Lise Meitner Distinguished Lecture and Medal" },
    { year: "2023", name: "Breakthrough Prize in Fundamental Physics (shared)" },
    { year: "2024", name: "FOCS Test of Time Award" },
    { year: "2025", name: "Claude E. Shannon Award, IEEE Information Theory Society" },
  ],
  publications: [
    {
      title: "Algorithms for quantum computation: discrete logarithms and factoring",
      year: "1994",
      venue: "Proceedings of the 35th Symposium on Foundations of Computer Science, Santa Fe",
    },
    {
      title: "Scheme for reducing decoherence in quantum computer memory",
      year: "1995",
      venue: "Physical Review A 52, R2493",
      url: "https://link.aps.org/abstract/PRA/v52/pR2493",
    },
    {
      title: "Good Quantum Error-Correcting Codes Exist (with A. R. Calderbank)",
      year: "1996",
      venue: "arXiv:quant-ph/9512032; Physical Review A 54",
      url: "https://arxiv.org/abs/quant-ph/9512032",
    },
    {
      title: "Fault-tolerant quantum computation",
      year: "1996",
      venue: "arXiv:quant-ph/9605011",
      url: "https://arxiv.org/abs/quant-ph/9605011",
    },
    {
      title: "Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer",
      year: "1997",
      venue: "SIAM Journal on Computing 26, 1484–1509 (arXiv:quant-ph/9508027)",
      url: "https://arxiv.org/abs/quant-ph/9508027",
    },
    {
      title: "Simple Proof of Security of the BB84 Quantum Key Distribution Protocol (with John Preskill)",
      year: "2000",
      venue: "Physical Review Letters 85, 441 (arXiv:quant-ph/0003004)",
      url: "https://arxiv.org/abs/quant-ph/0003004",
    },
  ],
  legacy: [
    "Shor’s algorithm gave quantum computing an application with an exponential advantage over the best known classical methods on a problem that people outside physics cared about. The Gödel Prize committee noted that its influence reached beyond public-key cryptography and computer science, and published cost estimates for running it are now inputs to planning the move to quantum-safe cryptography, as Gidney’s 2025 paper states.",
    "The error-correction and fault-tolerance papers of 1995 and 1996 matter just as much. They showed that decoherence, the strongest physical objection to quantum computing, is a problem of engineering and overhead rather than a law of nature. The CSS construction he developed with Calderbank underlies many codes in use today, and the APS Landmarks article describes fault-tolerant methods based on his and Steane’s work as an expected design element of any large-scale machine.",
    "The resource estimates for running his algorithm keep falling. Gidney and Ekerå put the cost of factoring a 2048-bit RSA number at about 20 million noisy qubits in 2019; Gidney’s 2025 revision put it below one million, with the same hardware assumptions. No machine of that size has been reported, but the trend is one reason cryptographic migrations are planned well in advance.",
  ],
  misconceptions: [
    {
      myth: "Shor’s algorithm has already been used to break real encryption.",
      fact: "An early demonstration, reported in 2001, factored 15 into 3 and 5 with seven nuclear spins. Published estimates for factoring a 2048-bit RSA number describe a fault-tolerant machine of about 20 million noisy qubits (2019) or fewer than one million (2025). Those are planning estimates for a hypothetical device, not reports of a working attack.",
    },
    {
      myth: "Shor’s algorithm breaks every kind of encryption.",
      fact: "The algorithm addresses two specific problems: integer factoring and discrete logarithms. Its threat is to public-key systems built on those problems. It says nothing directly about other mathematical problems, which is why quantum-safe cryptography is built on different foundations.",
    },
    {
      myth: "The Shor code and Shor’s algorithm are the same thing.",
      fact: "They are separate results. Shor’s algorithm (1994) factors integers and computes discrete logarithms. The Shor code (1995) is a nine-qubit quantum error-correcting code that protects one qubit of stored information against an arbitrary error on any single physical qubit.",
    },
    {
      myth: "Shor invented quantum computing.",
      fact: "He did not. By his own account he learned of the field from talks by Charles Bennett and Umesh Vazirani and built directly on Daniel Simon’s paper. His contribution was an algorithm with an exponential speedup over known classical methods on a problem of wide practical importance, plus key early results on error correction.",
    },
  ],
  faq: [
    {
      q: "What does Shor’s algorithm actually do?",
      a: "It finds the prime factors of an integer, and solves the discrete logarithm problem, in a number of steps that grows only polynomially with the number of digits. It turns factoring into finding the period of the sequence a, a², a³, ... taken modulo N. A quantum computer computes these powers for a superposition of exponents and uses the quantum Fourier transform to make the period show up as peaks in the measurement results. A short classical calculation with greatest common divisors then gives the factors.",
    },
    {
      q: "Where and when was Shor’s algorithm first presented?",
      a: "At the 35th Symposium on Foundations of Computer Science (FOCS) in Santa Fe, New Mexico, in 1994, in the paper “Algorithms for quantum computation: discrete logarithms and factoring”, while Shor was at AT&T Bell Laboratories. A full version was posted on arXiv on 31 August 1995 and published in SIAM Journal on Computing in 1997. The journal paper won the 1999 Gödel Prize, and the conference paper received the FOCS Test of Time Award in 2024.",
    },
    {
      q: "What inspired the factoring algorithm?",
      a: "According to his MacTutor biography, Shor first heard about quantum computing in a late-1980s Bell Labs talk by Charles Bennett on quantum key distribution. A later visit by Umesh Vazirani, who spoke about his quantum complexity work with Ethan Bernstein, was what Shor called the turning point. He said he did not get far until he read Daniel Simon’s paper “On the power of quantum computation”, which used interference to find a hidden periodic pattern. Shor adapted that idea to modular exponentiation.",
    },
    {
      q: "What is the Shor code?",
      a: "Published in Physical Review A in 1995, it stores one qubit in nine physical qubits arranged as three groups of three. Within each group a repetition code guards against bit flips; across the groups the same idea in a rotated basis guards against phase flips. Parity checks reveal which qubit went wrong without reading the stored state. Because any single-qubit error is a combination of bit and phase flips, the code corrects an arbitrary error on any one of the nine qubits.",
    },
    {
      q: "What are CSS codes and what was Shor’s part in them?",
      a: "CSS stands for Calderbank-Shor-Steane. In 1996 Shor and Robert Calderbank posted “Good Quantum Error-Correcting Codes Exist”, which builds quantum codes from pairs of nested classical linear codes and proves that such codes can correct errors on a fixed fraction of their qubits with asymptotic rate 1 − 2H(2t/n). Andrew Steane developed related ideas in parallel. These codes separate bit-flip checks from phase-flip checks, a structure the surface code shares.",
    },
    {
      q: "What did Shor’s 1996 fault-tolerance paper show?",
      a: "Before it, a quantum circuit of t gates could tolerate only about 1/t error per gate, because errors pile up. Shor showed how to compute on encoded qubits so that the tolerable error per gate shrinks only as about 1/(log t)^c. For a million-gate computation that is the difference between one-in-a-million accuracy and, with c = 2, roughly one in 400. Later work with nested codes improved this to a constant threshold.",
    },
    {
      q: "How many qubits would it take to break RSA-2048 with Shor’s algorithm?",
      a: "Estimates change as methods improve. In 2019 Craig Gidney and Martin Ekerå estimated about 20 million noisy qubits running for about eight hours. In May 2025 Gidney estimated fewer than one million noisy qubits running for less than a week. Both assume a 0.1 percent gate error rate, a 1 microsecond surface code cycle and a 10 microsecond reaction time. They describe a hypothetical fault-tolerant machine, not one that has been built.",
    },
    {
      q: "Has Shor’s algorithm ever been run on real hardware?",
      a: "Yes, on very small numbers. In a paper posted on 30 December 2001, Lieven Vandersypen, Isaac Chuang and colleagues factored 15 into 3 and 5 using seven nuclear spins in a molecule, controlled by liquid-state nuclear magnetic resonance at room temperature. They presented it as a demonstration of techniques for precise control and modelling of a complex quantum system, and did not claim to have shown a route to large numbers.",
    },
    {
      q: "Where does Peter Shor work now, and what is his nationality?",
      a: "Since 2003 he has been the Henry Adams Morss and Henry Adams Morss, Jr. (1934) Professor of Applied Mathematics at MIT, according to MIT’s mathematics department directory. Before that he spent 1986 to 2003 at AT&T Bell Laboratories and AT&T Laboratories in New Jersey. The MacTutor biography describes him as an American mathematician and computer scientist and gives his birthplace as New York City.",
    },
  ],
  famousQuote: {
    text: "The turning point for me was when Umesh Vazirani visited the Bell Labs",
    source: "Peter Shor, CERN interview, as quoted in his MacTutor biography (University of St Andrews)",
  },
  related: [
    { label: "Shor’s algorithm", href: "/algorithms/shors-algorithm" },
    { label: "Shor’s algorithm lesson", href: "/learn/shors-algorithm" },
    { label: "Quantum Fourier transform", href: "/algorithms/quantum-fourier-transform" },
    { label: "Simon’s algorithm explained", href: "/learn/simons-algorithm-explained" },
    { label: "Shor code", href: "/dictionary/shor-code" },
    { label: "CSS code", href: "/dictionary/css-code" },
    { label: "Threshold theorem", href: "/dictionary/threshold-theorem" },
    { label: "BB84 protocol", href: "/algorithms/bb84-protocol" },
    { label: "Shor resource lab", href: "/shor-resource-lab" },
    { label: "Post-quantum cryptography", href: "/dictionary/post-quantum-cryptography" },
  ],
  relatedPeople: ["daniel-simon", "umesh-vazirani", "robert-calderbank", "andrew-steane", "john-preskill", "charles-bennett"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Peter Shor, MIT Department of Mathematics directory profile",
      url: "https://math.mit.edu/directory/profile.html?pid=247",
      note: "Checked current chair title, research interests, BA 1981 Caltech, PhD 1985 MIT under Tom Leighton, MSRI postdoc, AT&T 1986–2003, MIT from 2003, and the dated list of honours including the Killian citation and the 2025 Shannon Award.",
    },
    {
      title: "Peter Williston Shor, MacTutor History of Mathematics biography (University of St Andrews)",
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Shor/",
      note: "Checked birth date and place, description as an American mathematician, schooling, IMO 1977 and Putnam 1978 results, thesis title, Berkeley postdoc, Bell Labs 1986 and Florham Park 1996, his own quotes on Bennett, Vazirani and Simon, the 1994 FOCS paper and the list of prizes.",
    },
    {
      title: "MIT News report on Peter Shor’s 2023 Breakthrough Prize (22 September 2022)",
      url: "https://news.mit.edu/2022/shor-spielman-breakthrough-prize-0922",
      note: "Checked announcement date, $3 million shared prize, co-winners and citation, the summary of the algorithm and of error correction, and quotes from Shor and Alan Guth.",
    },
    {
      title: "1999 Gödel Prize, ACM SIGACT",
      url: "https://2016.sigact.hosting.acm.org/Prizes/Godel/1999.html",
      note: "Checked the winning paper, its SIAM Journal on Computing citation (vol. 26, 1997, pp. 1484–1509) and the committee’s description of its cryptographic significance.",
    },
    {
      title: "Shor, Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer, arXiv:quant-ph/9508027",
      url: "https://arxiv.org/abs/quant-ph/9508027",
      note: "Checked submission date (31 August 1995), revision date (29 January 1996) and the abstract’s claims about polynomial-time randomised algorithms on a hypothetical quantum computer.",
    },
    {
      title: "Shor, Scheme for reducing decoherence in quantum computer memory, Physical Review A 52, R2493",
      url: "https://link.aps.org/abstract/PRA/v52/pR2493",
      note: "Checked received date (17 May 1995), DOI and the abstract’s statement that the method uses a quantum analogue of error-correcting codes and assumes independent decoherence on each stored bit.",
    },
    {
      title: "APS Physics, Landmarks: Correcting Quantum Computer Errors (Physics 9, 65)",
      url: "https://physics.aps.org/articles/v9/65",
      note: "Checked the description of the nine-qubit code as three groups of three, the doubts about feasibility, Steane’s seven-qubit code, the 1998 first experimental demonstration and David DiVincenzo’s quote.",
    },
    {
      title: "Calderbank and Shor, Good Quantum Error-Correcting Codes Exist, arXiv:quant-ph/9512032",
      url: "https://arxiv.org/abs/quant-ph/9512032",
      note: "Checked dates (3 January and 18 April 1996), the definition of a quantum code correcting t errors among n qubits, and the asymptotic rate 1 − 2H(2t/n).",
    },
    {
      title: "Shor, Fault-tolerant quantum computation, arXiv:quant-ph/9605011",
      url: "https://arxiv.org/abs/quant-ph/9605011",
      note: "Checked dates (14 May 1996 and 6 March 1997) and the abstract’s comparison of O(1/t) tolerance without protection with O(1/(log t)^c) using encoded computation.",
    },
    {
      title: "Shor and Preskill, Simple Proof of Security of the BB84 Quantum Key Distribution Protocol, arXiv:quant-ph/0003004",
      url: "https://arxiv.org/abs/quant-ph/0003004",
      note: "Checked dates (1 March and 12 May 2000), the Physical Review Letters DOI, and the two-step argument via entanglement purification, Lo–Chau and CSS codes.",
    },
    {
      title: "Vandersypen et al., Experimental realization of Shor’s quantum factoring algorithm using nuclear magnetic resonance, arXiv:quant-ph/0112176",
      url: "https://arxiv.org/abs/quant-ph/0112176",
      note: "Checked the date (30 December 2001), author list, the factoring of 15 into 3 and 5 with seven spin-1/2 nuclei in room-temperature liquid-state NMR, and the Nature DOI.",
    },
    {
      title: "Gidney, How to factor 2048 bit RSA integers with less than a million noisy qubits, arXiv:2505.15917",
      url: "https://arxiv.org/abs/2505.15917",
      note: "Checked the date (21 May 2025), the restated 2019 estimate of 20 million qubits and 8 hours, the new estimate of under a million qubits and under a week, the hardware assumptions and the three techniques credited.",
    },
  ],
};
