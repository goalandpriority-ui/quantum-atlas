import type { Algorithm } from "../algorithmTypes";

export const kuperbergDihedralHspAlgorithm: Algorithm = {
  slug: "kuperberg-dihedral-hsp",
  name: "Kuperberg’s Algorithm for the Dihedral Hidden Subgroup Problem",
  year: "2003",
  inventor: "Greg Kuperberg",
  category: "cryptography",
  speedupType: "exponential",
  difficulty: 5,
  summary:
    "Kuperberg’s sieve finds a hidden reflection in the dihedral group D_N with 2^{O(√log N)} quantum time and queries, by repeatedly pairing one-qubit phase states until a qubit carrying (−1)^s appears. It is subexponential, not polynomial, and it sets the best known quantum attack cost on CSIDH-style isogeny cryptography.",
  problem:
    "The dihedral group D_N holds the 2N rotations and reflections of a regular N-gon. An oracle computes a function f on D_N that takes equal values exactly on the cosets of a hidden subgroup {identity, one reflection}, and that reflection is labelled by an unknown s in Z_N. The task is to find s. Kuperberg’s 2003 abstract states that the classical query complexity is O(√N), and classical algorithms need on the order of √N queries, which is exponential in the input size n = log₂ N. The same problem can be restated as the cyclic hidden shift problem: given two injective functions f₀ and f₁ on Z_N with f₁(x) = f₀(x + s), find the shift s.",
  howItWorks:
    "Each query, followed by a quantum Fourier transform over Z_N and a measurement, leaves one qubit (|0⟩ + e^{2πiks/N}|1⟩)/√2 together with a known, uniformly random label k. A single such qubit reveals almost nothing. Two of them, with labels k and ℓ, can be merged by a CNOT and a measurement into one qubit with label k + ℓ or k − ℓ, each with probability 1/2, and the measurement says which. The sieve pairs qubits whose labels agree in a block of low-order bits and keeps the k − ℓ outcomes, so every stage clears one more block. After about √n stages a qubit with label N/2 appears; it equals (|0⟩ + (−1)^s|1⟩)/√2, and measuring it in the |±⟩ basis gives the lowest bit of s. The problem then shrinks to D_{N/2} and the process repeats, one bit per round.",
  realWorldImpact:
    "No quantum computer has run the sieve; a November 2026 trapped-ion experiment on small dihedral-type groups used single-sample Fourier sampling only and named one combination step as future work. The algorithm’s practical role is in cryptanalysis on paper. Childs, Jao and Soukharev used it in 2010 to construct isogenies between ordinary elliptic curves in subexponential quantum time, and the published quantum key-recovery estimates for the CSIDH key exchange are built on versions of it. Peikert’s 2020 Eurocrypt paper estimated that CSIDH-512 keys fall to about 2^16 quantum evaluations of the group action plus 2^40 bits of quantumly addressable classical memory, which he says strongly invalidates the parameter set’s claimed NIST level 1 security.",
  lastUpdated: "December 26, 2026",
  overview: [
    "The hidden subgroup problem asks for a subgroup H of a group G given only a function that is constant on the cosets of H and different on different cosets. For abelian groups the standard method of coset states and Fourier sampling solves it in polynomial time; Simon’s algorithm and the period-finding core of Shor’s algorithm are the best-known cases. The dihedral group is the simplest non-abelian group where that method stalls, and Kuperberg’s 2003 algorithm is the main known way through.",
    "The result is a different kind of speedup from Shor’s. Kuperberg proved time and query complexity 2^{O(√log N)} for a group of size 2N. Written with n = log₂ N, that is 2^{O(√n)}: far fewer than the roughly 2^{n/2} queries a classical algorithm needs, but more than any polynomial in n. The type label on this page is the nearest allowed value; the honest description is superpolynomial but subexponential, and the separation from classical algorithms is proven only in the black-box query model.",
    "Three later versions matter. Regev’s 2004 variant keeps subexponential time but uses only polynomial quantum space. Kuperberg’s 2011 collimation sieve moves the bulk memory into classical storage that can be read in superposition, and is heuristically faster. Peikert’s 2020 generalisation runs on cyclic groups of any order and comes with a classical simulator, which is how its CSIDH estimates were made.",
  ],
  history: [
    "Before Kuperberg’s work, Ettinger and Høyer had shown that a number of oracle calls linear in the output length already determines a hidden reflection in a dihedral group, but turning those measurements into the answer appeared to need exponential computation. Kuperberg’s paper describes their method as a maximum-likelihood test over O(log N) cosine-type observations, solved by brute force.",
    "Oded Regev posted “Quantum computation and lattice problems” on 1 April 2003. It showed that an algorithm solving the dihedral hidden subgroup problem by coset sampling would solve the unique shortest vector problem, and gave a quantum reduction from Θ(n^2.5)-unique-SVP to average-case subset sum. The dihedral case became the place where a Fourier-sampling attack on lattice problems would have to come from.",
    "Greg Kuperberg posted his sieve on arXiv on 14 February 2003 (quant-ph/0302112, revised December 2004); the journal version appeared in SIAM Journal on Computing in 2005. Its acknowledgements credit Regev with related ideas and with a space-efficient variation. Regev’s variant, quant-ph/0406151, runs in time 2^{O(√(log N log log N))} with only polynomial space.",
    "In December 2010 Childs, Jao and Soukharev gave what they call the first non-trivial application: constructing isogenies between ordinary elliptic curves in subexponential quantum time, assuming the Generalized Riemann Hypothesis, by recasting the task as a hidden shift. Kuperberg’s second algorithm followed in December 2011. Once the CSIDH key exchange was proposed in 2018, its quantum security became a question about the constants in these sieves, and Bonnetain and Schrottenloher and then Peikert published concrete estimates, both appearing at Eurocrypt 2020.",
  ],
  intuition: [
    "Each measured sample is a qubit whose relative phase is 2πks/N. With N = 1024 and s = 717, a label k = 1 makes the |+⟩ outcome appear with probability cos²(π·717/1024) ≈ 0.346, and k = 3 gives about 0.903. One shot of a biased coin tells little, and different labels give different biases.",
    "One label gives a certain answer: k = N/2. Its phase is πs, so the qubit is |+⟩ when s is even and |−⟩ when s is odd. Random labels hit N/2 with probability only 1/N, so the algorithm manufactures that label by arithmetic on labels: combining qubits with labels k and ℓ gives k − ℓ half the time, and if k and ℓ agree in their lowest five bits, k − ℓ ends in five zeros.",
    "Pairing by matching blocks is a birthday-style search. More stages make each match easier to find but throw away about three quarters of the qubits at every stage. Balancing the two, with about √n stages of about √n bits each, gives the 2^{O(√n)} cost.",
  ],
  steps: [
    "Query the oracle on a uniform superposition over D_N and discard the output register. What remains is a coset state (|z, 0⟩ + |z + s, 1⟩)/√2 for an unknown random z.",
    "Apply the quantum Fourier transform over Z_N to the rotation register and measure it. The outcome k is uniform on Z_N and the reflection qubit is left as (|0⟩ + e^{2πiks/N}|1⟩)/√2, up to a global phase.",
    "Collect a list of such qubits with their labels. Sort them into buckets by the next block of low-order label bits.",
    "Within each bucket, take pairs (k, ℓ), apply a CNOT from the first qubit to the second and measure the second. Outcome 0 leaves label k + ℓ and outcome 1 leaves k − ℓ, each with probability 1/2. Keep the k − ℓ results, whose labels now end in one more block of zeros; discard the rest and any label 0.",
    "Repeat for the next block until labels are multiples of N/2. A qubit with label exactly N/2 measured in the |±⟩ basis gives s mod 2 with certainty.",
    "Use the known bit to correct the phase of fresh samples, which turns the instance into one on D_{N/2} with secret ⌊s/2⌋, and repeat. After n rounds every bit of s is known. For N not a power of two, Kuperberg’s paper gives a separate construction, and Peikert’s version collimates high-order bits instead.",
  ],
  workedExample: [
    "Fresh example for this page: N = 1024 (n = 10) and hidden s = 717 = 1011001101 in binary. The site’s Hidden Subgroup Problem lesson uses N = 8 and a single sample; this run carries the full sieve through all ten rounds. Every coset state, Fourier transform, CNOT and measurement was simulated as a state vector in NumPy 2.5.3 on 26 December 2026, and every intermediate qubit was checked to equal the predicted phase state to 1 part in 10⁹.",
    "Round 1 drew 64 samples and used two stages: pair on bits 0–4, then on bits 5–8. Example pair: labels 1111001101 and 0111101101 share their last five bits, and their difference is 0111100000. The 64 qubits fell to 13 after the first stage and 2 after the second, and both survivors had label 512. Measuring one in the |±⟩ basis gave |−⟩ with probability 1, so s is odd.",
    "Removing the known bit’s phase from new samples turned the instance into D₅₁₂ with secret 358, and so on down. The ten rounds used 788 samples in this run and recovered 1011001101 = 717. With the same per-round batch sizes, the expected total from 4,000 simulated repetitions per round is about 770 samples.",
    "That is far more than the order of √1024 = 32 queries for a classical birthday-style search, and more than the 40 single-qubit samples after which brute-force maximum likelihood over all 1,024 candidates found s in 98.3% of 2,000 trials. At this size the sieve loses; its advantage is asymptotic. The deep sections give the full trace, the sample counts against n and where more stages start to pay.",
  ],
  complexity: [
    { label: "Queries and time, N = 2^n (Kuperberg 2005, Theorem 3.1)", value: "O(8^{√n}) queries and Õ(8^{√n}) time, from a deliberately simple analysis with constants not optimised." },
    { label: "General N (Kuperberg 2005, Theorem 5.1)", value: "Õ(3^{√(2 log₃ N)}) queries, about 2^{28.5} for n = 256 if lower-order factors are ignored (computed here)." },
    { label: "Quantum space, first algorithm", value: "2^{O(√log N)} qubits held at once, the main practical drawback." },
    { label: "Regev 2004 variant", value: "Time 2^{O(√(log N log log N))}, quantum space polynomial in log N." },
    { label: "Kuperberg 2011 collimation sieve", value: "Quantum time exp(O(√log N)), classical space exp(O(√log N)), quantum space O(log N); heuristic Õ(2^{√(2 log₂ N)}) with quantumly addressable classical memory." },
    { label: "Classical query complexity", value: "O(√N) = O(2^{n/2}) queries, as stated in Kuperberg’s abstract; exponential in the input size." },
  ],
  hardwareNeeds: [
    "The first algorithm needs about 2^{O(√n)} qubits alive at the same time, because the whole list of phase qubits is stored while pairs are found. For cryptographic sizes this is far beyond any device. Regev’s and Kuperberg’s later versions bring quantum memory down to polynomial or O(log N) qubits, and the 2011 version relies on quantum random access to a large classical memory instead.",
    "Each sample costs one oracle call, and in applications the oracle is the expensive part. For CSIDH the oracle evaluates a class-group action on elliptic curves in superposition. Peikert’s paper cites an estimate of about 2^40 nonlinear bit operations for one CSIDH-512 evaluation, which he translates to 2^40 to 2^44 T-gates, and his whole-attack figures of roughly 2^56 to 2^60 T-gates count about 2^16 calls of that oracle plus the sieve’s own gates.",
  ],
  applications: [
    "Isogeny cryptanalysis: the action of an ideal class group on elliptic curves gives a hidden shift problem, so the sieve recovers CSIDH secret keys in subexponential quantum time. Published parameter estimates for CSIDH depend on its constants.",
    "Lattice problems: by Regev’s reduction, a polynomial-time dihedral algorithm based on coset sampling would solve Θ(n^2.5)-unique-SVP. Kuperberg’s sieve is subexponential and does not meet that bar, so it does not threaten lattice-based encryption.",
    "Hidden shift problems in any finitely generated abelian group, which Kuperberg’s paper shows are equivalent to hidden reflections in a generalised dihedral group and solves in 2^{O(√n)} time.",
  ],
  limitations: [
    "Subexponential is not efficient. For n = 256, the Theorem 5.1 expression alone gives about 2^{28.5} queries before constants and polylog factors, and the CSIDH-512 oracle alone is estimated at 2^40 to 2^44 T-gates per call.",
    "The sieve needs many samples per bit, and at small sizes it loses to classical search: about 770 samples for N = 1024 in this page’s simulation against a classical cost on the order of 32 queries.",
    "The first algorithm’s quantum memory grows like its running time. Space-saving versions trade it for longer runs or for quantum random-access memory, which has not been built at scale.",
    "The method is specific. Moore, Russell and Śniady showed, as Childs’s lecture notes report, that sieves of this combining type need 2^{Ω(√n)} queries for the symmetric-group problem behind graph isomorphism.",
  ],
  misconceptions: [
    "“Kuperberg’s algorithm breaks lattice cryptography.” It does not. Regev’s reduction needs a polynomial-time dihedral algorithm of a particular kind, and the sieve is subexponential.",
    "“It is an exponential speedup like Shor’s.” The quantum cost 2^{O(√n)} is still superpolynomial in n; it is only far smaller than the classical 2^{n/2}.",
    "“CSIDH is broken.” Peikert’s and Bonnetain and Schrottenloher’s papers conclude that the original parameters give less quantum security than claimed; the attack has not run on hardware, and the question is how large parameters must be.",
  ],
  howItCompares: [
    "Against Simon’s and Shor’s algorithms: those groups are abelian, each Fourier sample gives a linear constraint, and a polynomial number of samples finishes the job by linear algebra or continued fractions. In the dihedral case each sample is a single biased qubit, and Kuperberg’s sieve is a quantum combining procedure rather than classical post-processing.",
    "Against classical algorithms: in the black-box model a classical algorithm needs order √N queries, so for n = 256 the gap is 2^128 against roughly 2^{28.5} under Theorem 5.1 with constants dropped. For the isogeny instance, Childs, Jao and Soukharev state that the fastest known classical algorithm takes exponential time.",
    "Against Ettinger and Høyer’s approach: a linear number of samples carries enough information, but extracting s that way takes exponential classical computation. Kuperberg spends more samples to make the processing subexponential.",
  ],
  whyItMatters: [
    "It marks the boundary of the hidden subgroup method: the abelian case is efficient, and the dihedral case, the first non-abelian step, has only this subexponential answer after more than two decades.",
    "It decides how large isogeny parameters must be against quantum attack, and the absence of a polynomial version is part of why lattice schemes are trusted.",
  ],
  faq: [
    { q: "What does 2^{O(√log N)} mean in practice?", a: "With n = log₂ N bits, the cost grows like 2^{c√n} for some constant c. For n = 256, Kuperberg’s Theorem 5.1 form 3^{√(2 log₃ N)} is about 2^{28.5}, against 2^128 classical queries. It grows faster than any polynomial in n, so it is subexponential, not efficient." },
    { q: "Why can’t Shor-style Fourier sampling solve the dihedral case directly?", a: "Each sample leaves one qubit whose phase depends on s and a random label. Ettinger and Høyer showed that linearly many samples determine s, but nobody knows how to compute s from them in polynomial time; brute-force maximum likelihood checks all N candidates." },
    { q: "Does Kuperberg’s algorithm threaten lattice-based encryption?", a: "No. Regev’s 2003 reduction would turn a polynomial-time dihedral algorithm of the coset-sampling kind into a quantum algorithm for a unique shortest vector problem. A subexponential algorithm does not give that, and no polynomial one is known." },
    { q: "How does it apply to CSIDH?", a: "Recovering a CSIDH key means finding a hidden shift under a class-group action, a dihedral-type problem over a cyclic group of about 2^257.1 elements for CSIDH-512. Peikert estimated about 2^16 quantum group-action evaluations and 2^40 bits of quantum-readable classical memory for that size." },
    { q: "Has anyone run Kuperberg’s sieve on a quantum computer?", a: "Not in any source found for this page. A 2026 IonQ Forte experiment by O’Brien solved small hidden subgroup instances in groups Z_q ⋉ Z_p with p ≤ 7 using single-sample measurements, and listed one combination step of the sieve as possible future work." },
    { q: "What is the difference between Kuperberg’s 2003 and 2011 algorithms?", a: "The first stores all phase qubits at once, needing 2^{O(√log N)} quantum space. The 2011 collimation sieve combines longer phase vectors, keeps quantum space at O(log N), stores labels classically, and is heuristically faster when that classical memory can be read in superposition." },
  ],
  related: ["hidden-subgroup-problem", "simons-algorithm", "shors-algorithm", "quantum-fourier-transform"],
  relatedLearnSlug: "hidden-subgroup-problem",
  lessonLinks: [
    { slug: "hidden-subgroup-problem", title: "The Hidden Subgroup Problem" },
    { slug: "simons-algorithm-explained", title: "Simon’s Algorithm: The First Exponential Quantum Speed-Up, Worked Step by Step" },
    { slug: "quantum-fourier-transform", title: "The Quantum Fourier Transform" },
    { slug: "post-quantum-cryptography-nist-standards", title: "Post-Quantum Cryptography: What Shor Breaks, What Survives, and the NIST Standards (ML-KEM, ML-DSA, SLH-DSA)" },
  ],
  termLinks: [
    { slug: "hidden-subgroup-problem", title: "Hidden Subgroup Problem" },
    { slug: "lattice-based-cryptography", title: "Lattice-Based Cryptography" },
    { slug: "query-complexity", title: "Query Complexity" },
    { slug: "post-quantum-cryptography", title: "Post-Quantum Cryptography" },
  ],
};
