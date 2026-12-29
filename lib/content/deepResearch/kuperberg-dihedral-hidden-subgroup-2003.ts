import type { DeepProfile } from "../deepTypes";

export const kuperbergDihedralHiddenSubgroup2003Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "What Theorems 1.1, 3.1, 5.1 and 7.1 each promise",
      body: [
        "The paper states four complexity results, and they are easy to blur together. Theorem 1.1 is the headline: a quantum algorithm that finds a hidden reflection in D_N, a group of order 2N, with time and query complexity 2^{O(√log N)}. The introduction adds that the algorithm also needs 2^{O(√log N)} quantum space and that a classical algorithm needs on the order of √N queries. The O hides an unspecified constant in the exponent, which is why the abstract writes the bound as exp(C√log N).",
        "Theorem 3.1 is the one with a full proof and explicit constants. For N = 2^n, Algorithm 1 uses O(8^{√n}) queries and Õ(8^{√n}) computation time. Theorem 5.1 is sharper but rests partly on a heuristic: the greedy Algorithm 3, for N a power of some base r, uses Õ(3^{√(2 log₃ N)}) queries and time quasilinear in the number of queries. Theorem 7.1 moves from reflections to shifts: the hidden shift problem in any finitely generated abelian group has an algorithm with time and query complexity 2^{O(√n)}, with n the length of the output.",
        "Underneath all four sits Proposition 2.1, which reduces finding an arbitrary hidden subgroup of D_N to finding the slope of a hidden reflection. The proof intersects the hidden subgroup with the rotations, which is an abelian problem that Shor’s methods handle, and passes to a quotient. So the paper is entitled to describe its algorithm as solving the dihedral hidden subgroup problem in general, not just one special case.",
      ],
      table: {
        caption: "The paper’s main complexity statements, as printed in arXiv:quant-ph/0302112 v2. n = log₂ N where N = 2^n; Õ hides logarithmic factors.",
        headers: ["Statement", "Setting", "Bound", "Status in the paper"],
        rows: [
          ["Theorem 1.1", "Hidden reflection in D_N, any N", "Time and queries 2^{O(√log N)}; quantum space 2^{O(√log N)}", "Proved via Algorithms 1 and 2"],
          ["Theorem 3.1", "N = 2^n, Algorithm 1", "O(8^{√n}) queries, Õ(8^{√n}) time", "Full proof with a Chernoff bound"],
          ["Theorem 5.1", "N = r^n, greedy Algorithm 3", "Õ(3^{√(2 log₃ N)}) queries, quasilinear time in queries", "Proof sketch plus heuristic and simulation"],
          ["Theorem 7.1", "Hidden shift, finitely generated abelian group", "Time and queries 2^{O(√n)}, n = output length", "Proof sketch via the structure theorem"],
          ["Corollary 7.2", "N ↪ 2N hidden substring", "Time and queries 2^{O(√log N)}", "Follows from Theorem 7.1"],
        ],
      },
    },
    {
      heading: "One phase qubit is a weak coin, except at label N/2",
      body: [
        "A query to the oracle on a uniform superposition, followed by discarding the output, leaves a mixture of coset states of the hidden reflection. A Fourier transform over the rotations and a measurement then return a uniformly random integer label k and one qubit |ψ_k⟩ = (|0⟩ + e^{2πiks/N}|1⟩)/√2, where s is the slope. Kuperberg notes that |ψ_{−k}⟩ = X|ψ_k⟩, so the labels k and −k carry the same information.",
        "Measured on its own in the |±⟩ basis, |ψ_k⟩ gives |+⟩ with probability cos²(πks/N). Take N = 32 and s = 19, the numbers used in the hand trace below. A sample with label 13 gives |+⟩ with probability cos²(π·247/32) ≈ 0.402, and one with label 7 gives about 0.778 (both computed for this page). Each sample is a coin whose bias mixes the secret with a random label, and the measurement destroys the qubit.",
        "One label is different. For k = N/2 the phase is πs, so the qubit is exactly |+⟩ when s is even and exactly |−⟩ when s is odd. For s = 19 the check script gives P(+) = 0 to twelve decimal places. Fourier sampling produces this label with probability only 1/N, so the algorithm builds it by arithmetic on labels instead of waiting for it.",
      ],
    },
    {
      heading: "One round of Algorithm 1 by hand: N = 32, slope 19",
      body: [
        "Here n = 5, so m = ⌈√(n−1)⌉ = 2. Algorithm 1 clears the n − 1 = 4 low bits of the labels in two stages of 2 bits each: stage 1 pairs labels that agree in bits 0 and 1, stage 2 pairs labels that agree in bits 2 and 3, and the surviving top bit, value 16, is the target. The proof’s starting list for m = 2 is 3·2^{6} = 192 qubits. To fit on a page this trace uses 12, so it is an illustration of the mechanics, not of the sample count the theorem needs. The labels were picked for the trace and the CNOT outcomes were chosen rather than drawn; each merged state was then built as a state vector in NumPy and matched the predicted |ψ⟩ with fidelity 1 to twelve decimal places.",
        "The twelve labels, sorted by their two lowest bits, fall into three buckets: low bits 01 hold 13, 9, 25 and 5; low bits 10 hold 6, 26, 30, 2 and 14; low bits 11 hold 31, 23 and 7. Pairing inside each bucket gives five pairs, with 14 and 7 left over. A CNOT and a measurement on each pair yields k + ℓ on outcome 0 and k − ℓ on outcome 1, modulo 32, each with probability exactly 1/2.",
      ],
      table: {
        caption: "Stage-by-stage trace for N = 32, s = 19 (labels in 5-bit binary; outcomes chosen for illustration, each resulting state checked by NumPy state-vector simulation on 29 December 2026).",
        headers: ["Stage", "Pair k, ℓ", "Outcome", "New label", "Result"],
        rows: [
          ["1", "13 (01101), 9 (01001)", "1: k − ℓ", "4 (00100)", "kept"],
          ["1", "25 (11001), 5 (00101)", "1: k − ℓ", "20 (10100)", "kept"],
          ["1", "6 (00110), 26 (11010)", "1: k − ℓ", "12 (01100)", "kept"],
          ["1", "30 (11110), 2 (00010)", "0: k + ℓ", "0 (00000)", "dropped"],
          ["1", "31 (11111), 23 (10111)", "1: k − ℓ", "8 (01000)", "kept"],
          ["2", "4 (00100), 20 (10100)", "1: k − ℓ", "16 (10000)", "target reached"],
        ],
      },
      after: [
        "After stage 1 the list is 4, 20, 12 and 8, all ending in 00. In stage 2 only 4 and 20 agree in bits 2 and 3, so 12 and 8 are lost. The pair 4, 20 gives 16 on outcome 1; on outcome 0 it would have given 24 (11000), which the algorithm discards. Measuring |ψ_16⟩ in the |±⟩ basis gives |−⟩ with certainty, so s is odd. Twelve samples produced one useful qubit, and with a less lucky coin in stage 2 they would have produced none.",
        "Round 2 uses the known bit. Each fresh sample gets a phase gate that removes e^{2πik·1/32} from its |1⟩ part, which turns |ψ_k⟩ for D₃₂ with slope 19 into a phase qubit for D₁₆ with slope (19 − 1)/2 = 9 and label k mod 16; the check script confirmed this with fidelity 1 for k = 7. The same sieve then finds 9 mod 2 = 1, and so on until all five bits of 19 = 10011 are known.",
      ],
    },
    {
      heading: "The paper’s own list sizes at n = 17: a 12,288-label run",
      body: [
        "To see Algorithm 1 at the scale its proof describes, this page ran it classically on labels alone. That is legitimate for counting, because each CNOT outcome is a fair coin whatever s is, so the labels evolve the same way for every slope. With n = 17, m = ⌈√16⌉ = 4 and four stages of 4 bits clear bits 0 to 15, leaving labels 0 and 2^16 = 65,536. The starting list is the proof’s 3·2^{3m} = 12,288 labels.",
        "The table compares 300 simulated rounds with the idealisation that each stage keeps exactly a quarter of the list: half the labels form pairs and half the pairs give k − ℓ. The simulated ratios per stage were 0.2501, 0.2495, 0.2401 and 0.2406. The later stages fall short of a quarter because each of the 16 buckets can leave one label unmatched, and that loss matters more as the list shrinks, which is exactly the 2^m term the proof allows for.",
      ],
      table: {
        caption: "List sizes per stage for one round at n = 17 with the proof’s starting list (label-only simulation, 300 rounds, NumPy seed 29; traced run seed 5; run on 29 December 2026). Final labels are 0 or 65,536.",
        headers: ["After stage", "Quarter per stage from 12,288", "Mean of 300 runs", "Smallest of 300", "Traced run"],
        rows: [
          ["0 (start)", "12,288", "12,288", "12,288", "12,288"],
          ["1", "3,072", "3,072.9", "2,970", "3,048"],
          ["2", "768", "766.8", "713", "752"],
          ["3", "192", "184.1", "149", "187"],
          ["4 (final)", "48", "44.3", "27", "40"],
        ],
      },
      code: {
        caption: "One round of Algorithm 1 on labels only, n = 17, with the proof’s list size. Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3. Output: list sizes per stage: [12288, 3048, 752, 187, 40]; labels equal to N/2 = 65536 : 16 ; labels 0: 24.",
        lines: [
          "import math, numpy as np",
          "n = 17; N = 2**n                         # labels live in Z_N, N = 131,072",
          "m = math.ceil(math.sqrt(n - 1))          # Algorithm 1: m = 4 stages of 4 bits",
          "rng = np.random.default_rng(5)",
          "L = rng.integers(0, N, 3 * 2**(3*m))     # proof’s starting list: 12,288 labels",
          "sizes = [len(L)]",
          "for j in range(m):",
          "    key = (L >> (j*m)) & (2**m - 1)      # the block of bits this stage clears",
          "    L, key = L[np.argsort(key, kind=\"stable\")], np.sort(key, kind=\"stable\")",
          "    out, i = [], 0",
          "    while i + 1 < len(L):",
          "        if key[i] == key[i+1]:           # a matched pair: CNOT, measure",
          "            if rng.random() < 0.5:       # outcome 1 gives label k - l: keep it",
          "                out.append((L[i] - L[i+1]) % N)",
          "            i += 2",
          "        else:",
          "            i += 1                       # unmatched label waits or is lost",
          "    L = np.array(out)",
          "    if j < m - 1:",
          "        L = L[L != 0]                    # label 0 carries no information",
          "    sizes.append(len(L))",
          "print(\"list sizes per stage:\", sizes)",
          "print(\"labels equal to N/2 =\", N//2, \":\", int(np.sum(L == N//2)), \"; labels 0:\", int(np.sum(L == 0)))",
        ],
      },
      after: [
        "All 300 rounds ended with at least one label 65,536; on average 21.8 of the 44.3 final labels were 65,536, a fraction of 0.49. That near-even split is what the proof predicts: the top bit is never used to decide which labels pair, so it stays unbiased. The theorem’s list is generous at this size. Starting with 768, 1,536 and 3,072 labels instead, 300 simulated rounds each succeeded 42%, 78% and 99% of the time, and 6,144 succeeded every time. Repeating at n = 26 (m = 5, starting list 98,304) gave mean final lists of 90.1 labels with 44.9 of them equal to 2^25, and per-stage ratios again near 0.25.",
      ],
    },
    {
      heading: "Inside the proof of Theorem 3.1: pairs, fair coins and a Chernoff bound",
      body: [
        "The proof keeps track of only two losses. First, in each stage the labels sit in 2^m buckets by their next m bits, and each bucket can leave at most one label unpaired, so at least (|L_j| − 2^m)/2 pairs form. Second, each pair yields k − ℓ with probability exactly 1/2, independently, so the number of useful outcomes is a sum of unbiased Bernoulli variables. Kuperberg bounds the chance that such a sum of N terms falls below (1 − b)N/2 by e^{−Nb²/2}, with b = 2^{j−4m/3} at stage j, and carries constants between 3 and 9 through an induction on the stage to keep the list above a floor proportional to 2^{3m−2j}.",
        "The conclusion as printed is that each stage succeeds with probability at least 1 − e^{−2^{m/3−1}}, and all m stages together with probability at least (1 − e^{−2^{m/3−1}})^m, which tends to 1 as m grows. The size bookkeeping works because each stage costs a factor of about 4 and there are m stages, so a list of order 8^m = 2^{3m} ends with order 2^m qubits, enough that some have label 2^{n−1}. Since m ≈ √n, the per-round cost is about 8^{√n}, and n rounds add only a polynomial factor.",
        "The guarantee is weak at small m and strong at large m, as the table shows. At m = 4, the case simulated above, the proof promises success only with probability 0.26 or more, while the simulation succeeded in 300 of 300 rounds. By m = 10 the bound is already 0.937. That gap is normal for a Chernoff-style proof: it certifies the asymptotic rate and says little about constants at toy sizes.",
      ],
      table: {
        caption: "The success guarantee in the proof of Theorem 3.1, evaluated for this page from the printed form (1 − e^{−2^{m/3−1}}) per stage and its m-th power for a round.",
        headers: ["m (stages)", "n with m = ⌈√(n−1)⌉", "Per-stage bound", "Whole-round bound"],
        rows: [
          ["4", "11 to 17", "≥ 0.7163", "≥ 0.2633"],
          ["5", "18 to 26", "≥ 0.7955", "≥ 0.3187"],
          ["10", "83 to 101", "≥ 0.9935", "≥ 0.9371"],
          ["16", "227 to 257", "failure ≤ 1.8 × 10⁻⁹", "failure ≤ 2.9 × 10⁻⁸"],
        ],
      },
      after: [
        "Childs’s 2011 lecture notes present the same algorithm with slightly different bookkeeping: they start from Θ(16^{√n}) states, use m = ⌈√n⌉ stages, and require the exponent ℓ of the starting list to satisfy ℓ > m + 3n/m + 1, a condition minimised near m ≈ √n. The constants differ from the paper’s, and both give 2^{O(√n)}; the notes defer to Section 3.1 of the journal version for the careful Chernoff argument.",
      ],
    },
    {
      heading: "The budget the proof guarantees, set against √N and N",
      body: [
        "Theorem 3.1 is often quoted only as 8^{√n}, but the proof gives a concrete schedule: 3·2^{3m} queries per round with m = ⌈√(n−1)⌉, and one round per bit, each on a group half the size of the last. The table adds those budgets up for a few sizes and sets them beside √N, the order of the classical query count, and N, the cost of checking every slope. This is the proof’s provable budget, not an estimate of the best implementation; the site’s algorithm page on Kuperberg’s method compares the asymptotic formulas of the later variants instead.",
      ],
      table: {
        caption: "Base-2 logarithms of query counts, computed for this page on 29 December 2026. Per round: 3·8^m. All rounds: the sum over n′ = n, n − 1, …, 2 of 3·8^{⌈√(n′−1)⌉}, plus one. Classical: √N and N.",
        headers: ["n = log₂ N", "m", "Per round", "All rounds", "8^{√n}", "√N", "N"],
        rows: [
          ["17", "4", "13.6", "16.5", "12.4", "8.5", "17"],
          ["26", "5", "16.6", "19.9", "15.3", "13.0", "26"],
          ["37", "6", "19.6", "23.2", "18.2", "18.5", "37"],
          ["50", "7", "22.6", "26.4", "21.2", "25.0", "50"],
          ["65", "8", "25.6", "29.7", "24.2", "32.5", "65"],
          ["101", "10", "31.6", "36.0", "30.1", "50.5", "101"],
          ["257", "16", "49.6", "54.7", "48.1", "128.5", "257"],
          ["513", "23", "70.6", "75.7", "67.9", "256.5", "513"],
          ["1025", "32", "97.6", "103.7", "96.0", "512.5", "1025"],
        ],
      },
      after: [
        "The ceiling in m makes the budget jump in steps: at n = 50, m = 7 and one round costs 2^{22.6} against √N = 2^{25}, but at n = 51 the formula moves to m = 8 and one round costs 2^{25.6} against 2^{25.5}. Scanning every n up to a few hundred, the per-round budget stays below √N for all n ≥ 52, and the total over all rounds for all n ≥ 58. Below that, a classical birthday-style search needs fewer queries than the proof’s schedule. At n = 257 the proven total is about 2^{54.7} queries against 2^{128.5}, a gap that keeps widening, which is the point of the theorem.",
      ],
    },
    {
      heading: "Why combine qubits instead of cosine observations",
      body: [
        "Section 4 explains where the algorithm came from. Ettinger and Høyer had measured each sample immediately, obtaining what Kuperberg calls cosine observations, coin flips whose bias depends on cos² of an angle involving k and the unknown slope. They showed that O(log N) such observations determine s by maximum likelihood, but finding the maximum meant testing all N candidates. Kuperberg reports that his first version sieved these classical observations, and that keeping the qubits unmeasured and combining them quantumly significantly accelerates the algorithm.",
        "In representation-theory terms, the Fourier transform on D_N splits the state into two-dimensional irreducible representations V_k, with V_k isomorphic to V_{−k}, and the leftover qubit is the part fixed by the hidden reflection. The representation V_{N/2} is reducible, and that is why measuring it reveals the slope. The CNOT step is the tensor product V_k ⊗ V_ℓ followed by extracting one of its summands, which is the language the abstract uses. Kuperberg also points to two classical relatives: the Blum–Kalai–Wasserman algorithm for learning parity with noise and the Ajtai–Kumar–Sivakumar sieve for short lattice vectors, both of which pair noisy objects so that differences cancel blocks of coordinates.",
        "Section 5 records a remark of Høyer’s that shows what the sieve is aiming for. If one copy of each of |ψ_1⟩, |ψ_2⟩, |ψ_4⟩, …, |ψ_{2^{k−1}}⟩ is available with 2^k ≥ N, their tensor product is the Fourier state of s, and an inverse Fourier transform reads s off directly. For N = 32 and s = 19, the check script built the five-qubit product of |ψ_16⟩, |ψ_8⟩, |ψ_4⟩, |ψ_2⟩ and |ψ_1⟩, found overlap 1 with the Fourier state of 19, and recovered 19 with probability 1 after an inverse transform. That saves a factor of order log N over finding the bits one round at a time.",
        "Childs’s lecture notes add a caution: the sieve, though built from pairwise steps, amounts to a highly entangled measurement across all the registers it consumes, yet Ettinger and Høyer’s single-register measurements already carry enough information. Entanglement is therefore not what the problem needs in principle; what is missing is an efficient way to process the information.",
      ],
    },
    {
      heading: "From slopes to hidden shifts: Sections 6 to 8",
      body: [
        "Section 6 defines the generalised dihedral group D_A for any abelian group A: A extended by an element y of order 2 that inverts every element of A by conjugation. Proposition 6.1 states that the hidden shift problem in A (find s given f(a) = g(a + s)) and the hidden reflection problem in A (find s given f(a) = f(s − a)) are both equivalent to the hidden reflection problem in D_A. One direction builds a function on D_A out of f and g; the other needs an element of A of order greater than 2, and when every element has order 2 the paper notes that Simon’s algorithm already applies.",
        "Section 7 then proves Theorem 7.1 for every finitely generated abelian group, by writing A as a sum of cyclic groups after truncating free summands and running the sieve with an objective that counts cancelled digits. Corollary 7.2 handles a hidden substring problem, finding a shift between a function on N points and one on 2N points, through a spliced approximation: guess a shift t, build a test function, and use the fact that the trace distance between the true and test states is |s − t|/N. These are the results that let later authors apply the sieve to class-group actions, where nothing looks like a polygon.",
        "Section 8 separates three ways an oracle can hide a subgroup, which it calls deterministic, orthogonal and projective hiding, and states that its algorithms work with projective hiding, the most demanding of the three. It also proves that the uniform mixture of coset states reveals the least information about H among states fixed by H, which is part of why the paper treats the problem as hard for Fourier sampling.",
      ],
    },
    {
      heading: "Later sieves, attack estimates and the one experiment nearby",
      body: [
        "The follow-ups split into two lines. One reduced the memory of the sieve and made its constants concrete; the other turned it into an attack on isogeny-based key exchange. The table lists the main steps with each source’s own claims.",
      ],
      table: {
        caption: "Work building on the 2003 paper, with the figures each source reports (opened 29 December 2026).",
        headers: ["Year", "Work", "Reported cost or result", "What it added"],
        rows: [
          ["2003 (2005)", "Kuperberg, SIAM J. Comput. 35(1)", "2^{O(√log N)} time, queries and quantum space", "First subexponential algorithm"],
          ["2004", "Regev, quant-ph/0406151", "2^{O(√(log N log log N))} time, polynomial space", "Removes the large quantum memory"],
          ["2010", "Childs, Jao, Soukharev, 1012.4019", "Subexponential quantum isogeny construction, assuming GRH", "First non-trivial application"],
          ["2011 (2013)", "Kuperberg, 1112.3333; TQC 2013", "exp(O(√log N)) quantum time and classical space; O(log N) quantum space", "Collimation sieve; faster with QRACM"],
          ["2020", "Bonnetain, Schrottenloher, ePrint 2018/537", "CSIDH parameters below their expected quantum security", "Concrete costs for three hidden shift algorithms"],
          ["2020", "Peikert, ePrint 2019/725", "CSIDH-512: about 2^16 group-action evaluations, 2^40 bits of QRACM", "Collimation sieve for any cyclic group, with simulator"],
          ["2026", "O’Brien, 2611.06716", "Small Z_q ⋉ Z_p instances, p ≤ 7, on IonQ Forte", "Single-register sampling only; sieve step proposed as next"],
        ],
      },
      after: [
        "Regev’s variant waits for l + 4 phase qubits at a time, measures a weighted sum of their labels modulo 2^l, and, when a classical count of consistent bit strings lies between 2 and 32, projects onto two of them to leave one qubit with l more zero bits. Kuperberg’s 2011 paper generalises both his first sieve and Regev’s to longer phase vectors. Peikert reports that the earlier Bonnetain–Schrottenloher estimate for CSIDH-512 was about 2^32.5 evaluations and 2^31 qubits of quantum memory, against his 2^16 evaluations, and concludes that CSIDH-1024 and CSIDH-1792 also fall short of NIST level 1 except near the high end of the MAXDEPTH range. These are the authors’ estimates for machines that do not exist, and each depends on the cost of evaluating the group action in superposition.",
        "The 2025 survey by Dutto, Mercuri, Murru and Romano still presents the dihedral case as solved only in subexponential time, citing Kuperberg’s exp(O(√n)) time and space, the later O(n) quantum space version and Regev’s exp(O(√(n log n))) polynomial-space version. Two decades on, the 2003 bound has been refined in space and constants but not in its form.",
      ],
    },
    {
      heading: "What the paper did not show, and what it left open",
      body: [
        "Several claims attached to this paper go beyond it. The paper does not give a polynomial-time algorithm for any non-abelian group beyond what was known, does not touch lattice cryptography directly, and does not report any quantum run. Its quantitative claims are query and time bounds in the black-box model.",
      ],
      bullets: [
        "Not shown: that lattice-based encryption is weakened. Regev’s reduction needs a polynomial-time coset-sampling algorithm for the dihedral problem, and 2^{O(√n)} is not polynomial.",
        "Not shown: an exponential speedup in the sense of Shor’s algorithm. The gap to classical algorithms is 2^{O(√n)} against about 2^{n/2} queries, and the quantum side is still superpolynomial.",
        "Not shown: that isogeny schemes are broken. The CSIDH analyses that followed say how large parameters must be; they do not report a key recovered on hardware.",
        "Not shown: small memory. The original algorithm stores 2^{O(√log N)} qubits; the low-memory versions are Regev’s 2004 and Kuperberg’s 2011 papers.",
        "Left open by the paper: whether the symmetric-group problem, linked to graph isomorphism, has a useful quantum algorithm. Section 9 says its general sieve seems to work poorly there, that the best one could hope for is 2^{O(√log|G|)}, the same form as the classical Babai–Luks bound for graph isomorphism, and that the author believes the general symmetric problem is harder than graph isomorphism.",
        "Left open: when the three kinds of hiding in Section 8 differ in difficulty, and whether the general Algorithm 4 can be made efficient for other families of groups.",
        "Still open in 2026, in every source opened for this page: a polynomial-time quantum algorithm for the dihedral hidden subgroup problem, or a proof that none of a given kind exists.",
      ],
    },
  ],
  refs: [
    {
      title: "A subexponential-time quantum algorithm for the dihedral hidden subgroup problem",
      url: "https://arxiv.org/abs/quant-ph/0302112",
      publisher: "G. Kuperberg, arXiv:quant-ph/0302112 (2003; SIAM Journal on Computing 2005)",
      note: "Opened 29 December 2026. Checked the title, sole author, 14 February 2003 submission and 20 December 2004 revision, and the abstract’s exp(C√log N) bound, classical O(√N) and hidden shift extension. Also opened the full text at arxiv.org/pdf/quant-ph/0302112 and its ar5iv HTML rendering: read the UC Davis affiliation, Theorem 1.1, Proposition 2.1, Algorithm 1 with m = ⌈√(n−1)⌉, the proof of Theorem 3.1 (3·2^{3m} start, at most 2^m unmatched, Chernoff bound with b = 2^{j−4m/3}), Section 4 on cosine observations, Høyer’s remark, Theorem 5.1, Sections 6 to 9 and the open questions.",
    },
    {
      title: "A Subexponential Time Algorithm for the Dihedral Hidden Subgroup Problem with Polynomial Space",
      url: "https://arxiv.org/abs/quant-ph/0406151",
      publisher: "O. Regev, arXiv:quant-ph/0406151 (2004)",
      note: "Opened 29 December 2026. Checked the 21 June 2004 submission and the abstract’s claim of subexponential time with polynomial space. Also opened the full text at arxiv.org/pdf/quant-ph/0406151: checked the bound 2^{O(√(log N log log N))}, the routine on l + 4 qubits with a count between 2 and 32, and that it cites Kuperberg’s paper by its arXiv number.",
    },
    {
      title: "Another subexponential-time quantum algorithm for the dihedral hidden subgroup problem",
      url: "https://arxiv.org/abs/1112.3333",
      publisher: "G. Kuperberg, arXiv:1112.3333 (2011)",
      note: "Opened 29 December 2026. Checked the 14 December 2011 submission and the abstract’s quantum time and classical space exp(O(√log N)), O(log N) quantum space, and the speedup when classical memory has quantum random access.",
    },
    {
      title: "Quantum Computation and Lattice Problems",
      url: "https://arxiv.org/abs/cs/0304005",
      publisher: "O. Regev, arXiv:cs/0304005 (2003)",
      note: "Opened 29 December 2026. Checked the 1 April 2003 submission and the abstract: unique SVP solved given a coset-sampling algorithm for the dihedral HSP, the dihedral HSP solved via average-case subset sum, and the quantum reduction from Θ(n^2.5)-unique-SVP to average-case subset sum.",
    },
    {
      title: "Lecture 10: Kuperberg’s algorithm for the dihedral HSP",
      url: "https://www.cs.umd.edu/~amchilds/teaching/w11/l10.pdf",
      publisher: "A. M. Childs, quantum algorithms course notes (Winter 2011)",
      note: "Opened 29 December 2026. Checked the phase qubit, the CNOT rule (k + ℓ on outcome 0, k − ℓ on outcome 1), Θ(16^{√n}) starting states, m = ⌈√n⌉, the condition ℓ > m + 3n/m + 1, the reference to Section 3.1 of the journal version, the entangled-measurement remark and the Moore–Russell–Śniady lower bound for pairwise sieves on the symmetric-group case.",
    },
    {
      title: "Constructing elliptic curve isogenies in quantum subexponential time",
      url: "https://arxiv.org/abs/1012.4019",
      publisher: "A. M. Childs, D. Jao, V. Soukharev, arXiv:1012.4019 (2010); DOI 10.1515/jmc-2012-0016",
      note: "Opened 29 December 2026. Checked the 17 December 2010 submission, the GRH assumption, the reduction to a hidden shift problem, the phrase first nontrivial application of Kuperberg’s algorithm, the exponential classical baseline, and the remark that isogeny schemes may be uncompetitive with lattice schemes.",
    },
    {
      title: "Quantum Security Analysis of CSIDH",
      url: "https://eprint.iacr.org/2018/537",
      publisher: "X. Bonnetain, A. Schrottenloher, IACR Cryptology ePrint Archive 2018/537 (Eurocrypt 2020)",
      note: "Opened 29 December 2026. Checked that it is a major revision of a Eurocrypt 2020 paper, that it revisits three quantum hidden shift algorithms with non-asymptotic costs, and its conclusion that the CSIDH authors’ parameters do not meet their expected quantum security.",
    },
    {
      title: "He Gives C-Sieves on the CSIDH",
      url: "https://eprint.iacr.org/2019/725",
      publisher: "C. Peikert, IACR Cryptology ePrint Archive 2019/725 (Eurocrypt 2020)",
      note: "Opened 29 December 2026. Checked the abstract’s figures for CSIDH-512 (about 2^16 quantum group-action evaluations, about 2^40 bits of quantumly accessible classical memory), the earlier estimate of about 2^32.5 evaluations and 2^31 qubits, and the conclusions on NIST level 1 for CSIDH-512, -1024 and -1792.",
    },
    {
      title: "A survey about Hidden Subgroup Problem from a mathematical and cryptographic perspective",
      url: "https://arxiv.org/abs/2512.02087",
      publisher: "S. Dutto, P. Mercuri, N. Murru, L. Romano, arXiv:2512.02087 (2025)",
      note: "Opened 29 December 2026. Checked the 1 December 2025 submission and abstract. Also opened the full text at arxiv.org/pdf/2512.02087: took from its reference list the journal citation SIAM Journal on Computing 35(1), 170–188 (2005), DOI 10.1137/S0097539703436345, and the TQC 2013 publication of Kuperberg’s second algorithm, and checked its summary of the subexponential bounds for the dihedral case.",
    },
    {
      title: "Solving a non-abelian hidden subgroup problem on a trapped-ion quantum computer: the power of the measurement basis",
      url: "https://arxiv.org/abs/2611.06716",
      publisher: "O. O’Brien, arXiv:2611.06716 (2026)",
      note: "Opened 29 December 2026. Checked the 5 November 2026 submission, the IonQ Forte device, the groups Z_q ⋉ Z_p with p ≤ 7 and the comparison with an optimised classical algorithm for up to three queries. Also opened the full text at arxiv.org/pdf/2611.06716: checked that data were taken 9 to 12 October 2026 and that a single combination step of Kuperberg’s sieve is named as a natural next experiment, not performed.",
    },
  ],
};
