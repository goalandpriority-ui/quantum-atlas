import type { DeepProfile } from "../deepTypes";

export const kuperbergDihedralHsp: DeepProfile = {
  checkedOn: "December 26, 2026",
  sections: [
    {
      heading: "The hidden reflection, its coset states and the phase qubit each query leaves",
      body: [
        "Childs’s 2011 lecture notes write an element of D_N as a pair (x, a) with x in Z_N a rotation and a in {0, 1} marking a reflection, multiplied by the rule (x, a)·(y, b) = (x + (−1)^a y, a + b). Every reflection squares to the identity, so {(0, 0), (s, 1)} is a subgroup of order 2 for each s. The notes cite a reduction by Ettinger and Høyer showing that the general dihedral problem can be brought to this case, so the task is to learn the single number s.",
        "The left cosets of H = {(0, 0), (s, 1)} are (z, 0)H = {(z, 0), (z + s, 1)}, one for each z in Z_N. Querying the oracle on a uniform superposition and discarding its output leaves the state (|z, 0⟩ + |z + s, 1⟩)/√2 for a z the algorithm never learns. Applying the Fourier transform over Z_N, |x⟩ ↦ (1/√N) Σ_k e^{2πikx/N}|k⟩, to the first register gives (1/√(2N)) Σ_k e^{2πikz/N} |k⟩ ⊗ (|0⟩ + e^{2πiks/N}|1⟩). Every k now has the same weight 1/N whatever z was, and measuring k leaves (|0⟩ + e^{2πiks/N}|1⟩)/√2 with the unknown z reduced to a global phase. Kuperberg’s paper writes this qubit as |ψ_k⟩ and notes that |ψ_{−k}⟩ = X|ψ_k⟩, so labels can be negated for free with a bit flip.",
        "The page’s simulation built these states explicitly for N = 1024 and s = 717, as 2,048-entry vectors, applied the transform as a fast Fourier transform scaled by √N, and sampled k by the Born rule. The probability of each k came out as 1/1024 to within 4 × 10⁻¹⁹, and the post-measurement qubit matched |ψ_k⟩ with fidelity 1.000000000000.",
        "The same states arise from the cyclic hidden shift problem. Given injective f₀ and f₁ on Z_N with f₁(x) = f₀(x + s), the function f(x, a) = f_a(x) on D_N is constant exactly on the cosets of {(0, 0), (−s, 1)}, so finding that reflection gives the shift. Kuperberg’s Proposition 6.1 states the general version: hidden shift and hidden reflection problems in an abelian group A are equivalent to the hidden reflection problem in the generalised dihedral group built from A. This equivalence is why the algorithm reaches isogenies, where the group is a class group rather than Z_N with a visible rotation.",
      ],
    },
    {
      heading: "The CNOT merge: k + ℓ or k − ℓ, each with probability one half",
      body: [
        "Write a = e^{2πiks/N} and b = e^{2πiℓs/N}. Two phase qubits together are (|00⟩ + b|01⟩ + a|10⟩ + ab|11⟩)/2. A CNOT with the first qubit as control swaps the last two terms, giving (|00⟩ + b|01⟩ + ab|10⟩ + a|11⟩)/2. Measuring the second qubit splits this evenly. Outcome 0 leaves |0⟩ + ab|1⟩, which is |ψ_{k+ℓ}⟩. Outcome 1 leaves b|0⟩ + a|1⟩, which is b times |0⟩ + a b̄ |1⟩, that is |ψ_{k−ℓ}⟩ up to a global phase. Each outcome has probability exactly 1/2, independent of s, and the outcome tells which label was produced. This is the rule as written in Childs’s notes, and Kuperberg’s paper derives the same extraction.",
        "Nothing about s is lost or learned in the merge: the output is again a qubit of the standard form, only with a new label. The algorithm has full control over which labels meet, and none over which of the two outcomes occurs. In the check script the merge of labels 300 and 44 gave outcome 1, and the result matched |ψ_256⟩ with fidelity 1, against 0.1295 for |ψ_344⟩, so the outcome must be read before the label is recorded.",
        "The listing below is the merge on its own. It uses labels 973 and 493, which share their last five bits, so the k − ℓ outcome would end in five zeros. With this seed the coin fell the other way.",
      ],
      code: {
        caption: "One merge step for N = 1024, s = 717. Run on 26 December 2026 with Python 3.13, NumPy 2.5.3. Output: P(outcome 1) = 0.5, outcome = 0, new label = 442 (0110111010); overlap with phase_qubit(new) = 1.0; P(+) for label 512 = 0.0.",
        lines: [
          "import numpy as np",
          "N, s = 1024, 717                      # hidden reflection (s, 1) in D_1024",
          "rng = np.random.default_rng(4)",
          "def phase_qubit(k):                   # (|0> + e^{2 pi i k s/N}|1>)/sqrt2",
          "    return np.array([1, np.exp(2j*np.pi*k*s/N)])/np.sqrt(2)",
          "def combine(q1, q2):                  # CNOT (first controls second), measure second",
          "    st = np.kron(q1, q2)[[0, 1, 3, 2]].reshape(2, 2)",
          "    p1 = np.sum(abs(st[:, 1])**2)",
          "    out = int(rng.random() < p1)",
          "    v = st[:, out]",
          "    return out, v/np.linalg.norm(v), p1",
          "k, l = 973, 493                       # labels that agree in their low 5 bits",
          "out, v, p1 = combine(phase_qubit(k), phase_qubit(l))",
          "new = (k - l) % N if out else (k + l) % N",
          "print('P(outcome 1) =', round(p1, 6), ' outcome =', out, ' new label =', new, format(new, '010b'))",
          "print('overlap with phase_qubit(new) =', round(abs(np.vdot(phase_qubit(new), v))**2, 12))",
          "v2 = phase_qubit(512)                 # label N/2 carries (-1)^s",
          "print('P(+) for label 512 =', round(abs(np.vdot(np.array([1, 1])/np.sqrt(2), v2))**2, 12))",
        ],
      },
      after: [
        "Outcome 0 gave label 973 + 493 − 1024 = 442, whose low bits are not cleared, so the sieve would discard this qubit. The last line shows why label 512 is the target: for odd s it is exactly |−⟩, so the |+⟩ probability is 0.",
      ],
    },
    {
      heading: "Recovering s = 717 in D₁₀₂₄: the ten-round trace",
      body: [
        "The full run, in check.py, recovers the secret one bit per round, lowest bit first. Round 1 works in D₁₀₂₄. Once the lowest bit a = s mod 2 is known, each fresh sample with label k gets a phase gate that multiplies its |1⟩ part by e^{−2πika/N}. That leaves the phase 2πk(s − a)/N = 2πk·⌊s/2⌋/(N/2), which is a phase qubit for D₅₁₂ with label k mod 512 and secret 358. In general, after r bits are known the effective group is D_{2^{10−r}} and the secret is ⌊s/2^r⌋. The script checked after every correction and every merge that each qubit equalled the predicted phase state to within 10⁻⁹ in fidelity.",
        "Each round uses a batch of L₀ fresh samples, sorts them by label blocks, merges, and looks for a label equal to half the current group size. If none appears the batch is thrown away and a new one is drawn. Rounds with 4 to 10 label bits used two stages of nearly equal block sizes, rounds with 2 or 3 bits used one stage, and in the last round any sample with label 1 already carries (−1)^{s′}.",
        "In round 1 the first four merges that produced a k − ℓ outcome were 1111001101 with 0111101101 giving 0111100000, 0010010011 with 1001110011 giving 1000100000, 1100000011 with 0111100011 giving 0100100000, and 0100110110 with 0001110110 giving 0011000000. In each case the two labels agree in bits 0 to 4 and the difference ends in five zeros.",
      ],
      table: {
        caption: "Simulated run, N = 1024, s = 717 = 1011001101 (NumPy state vectors, seed 1, 26 December 2026). Sizes are for the batch that succeeded: samples, after stage 1, after stage 2.",
        headers: ["Round", "Group, secret", "Blocks (bits)", "Batch L₀", "Batches", "Samples", "List sizes", "Bit"],
        rows: [
          ["1", "D₁₀₂₄, 717", "5, 4", "64", "1", "64", "64 → 13 → 2", "1"],
          ["2", "D₅₁₂, 358", "4, 4", "48", "3", "144", "48 → 12 → 1", "0"],
          ["3", "D₂₅₆, 179", "4, 3", "40", "1", "40", "40 → 7 → 1", "1"],
          ["4", "D₁₂₈, 89", "3, 3", "32", "6", "192", "32 → 13 → 2", "1"],
          ["5", "D₆₄, 44", "3, 2", "24", "2", "48", "24 → 6 → 1", "0"],
          ["6", "D₃₂, 22", "2, 2", "16", "2", "32", "16 → 5 → 1", "0"],
          ["7", "D₁₆, 11", "2, 1", "12", "20", "240", "12 → 3 → 1", "1"],
          ["8", "D₈, 5", "2", "8", "2", "16", "8 → 1", "1"],
          ["9", "D₄, 2", "1", "4", "2", "8", "4 → 1", "0"],
          ["10", "D₂, 1", "none", "4", "1", "4", "4 (2 with label 1)", "1"],
        ],
      },
      after: [
        "Reading the bit column from round 10 back to round 1 gives 1011001101 = 717. The total was 788 samples. Round 7 needed 20 batches because a batch of 12 succeeds only about 10% of the time with that block split, which shows how much the batch size matters at small sizes.",
      ],
    },
    {
      heading: "Expected sample counts for N = 1024, set against two alternatives",
      body: [
        "A label-only simulation is enough to count samples, because each merge outcome is a fair coin whatever s is. With the batch sizes above, 4,000 simulated batches per round gave the success probabilities and expected costs in the table; a round with success probability p and batch size L₀ costs L₀/p samples on average when failed batches are simply redrawn.",
      ],
      table: {
        caption: "Expected samples per round for the schedule of the trace (label-only simulation, 4,000 batches per round, 26 December 2026). Round 10’s probability is exact: 1 − 2⁻⁴.",
        headers: ["Label bits", "Blocks", "Batch L₀", "Success per batch", "Expected samples"],
        rows: [
          ["10", "5, 4", "64", "0.508", "126.0"],
          ["9", "4, 4", "48", "0.406", "118.4"],
          ["8", "4, 3", "40", "0.400", "100.1"],
          ["7", "3, 3", "32", "0.338", "94.6"],
          ["6", "3, 2", "24", "0.267", "89.9"],
          ["5", "2, 2", "16", "0.173", "92.4"],
          ["4", "2, 1", "12", "0.101", "119.1"],
          ["3", "2", "8", "0.586", "13.7"],
          ["2", "1", "4", "0.331", "12.1"],
          ["1", "none", "4", "0.938", "4.3"],
        ],
      },
      after: [
        "The expected total is about 770 samples, close to the 788 of the traced run. Two comparisons put that in proportion. Kuperberg’s abstract gives the classical query complexity as O(√N), and √1024 = 32. And the information is already present in far fewer quantum samples: measuring each phase qubit in the |±⟩ or |±i⟩ basis gives an outcome with probability (1 + cos φ)/2 or (1 + sin φ)/2, with φ = 2πks/N, and choosing the most likely s among all 1,024 candidates recovered s = 717 in 60.5% of 2,000 simulated trials with 20 samples and 98.3% with 40. That is the Ettinger–Høyer route. Its catch is the last step, a search over all N candidates, which is exponential in n.",
        "At n = 10 the sieve is therefore the worst of the three. Its point is the growth rate: the classical cost doubles with every two extra bits, the maximum-likelihood search doubles with every bit, and the sieve’s cost grows like 2^{O(√n)}.",
      ],
    },
    {
      heading: "How many stages to use: simulated batch sizes from 10 to 32 label bits",
      body: [
        "Childs’s notes give the textbook balance. Starting from 2^ℓ qubits and clearing m bits per stage, each stage keeps roughly an eighth, so finishing n/m stages with enough qubits left requires ℓ > m + 3n/m + 1, minimised near m ≈ √n, which gives ℓ ≈ 4√n and an initial list of order 16^{√n}. Kuperberg’s own Theorem 3.1 bound for N = 2^n is O(8^{√n}) queries. Both analyses aim for a clean proof, not small constants. For n = 10 the inequality asks for 2^12 = 4,096 qubits, while the simulation above succeeds half the time with 54 to 64.",
        "The simulation can also show where extra stages begin to pay. For each number of label bits n and each number of stages t, with the n − 1 bits split as evenly as possible, a bisection over batch sizes found the smallest batch that produced a label of exactly 2^{n−1} in at least half of 300 simulated batches. A single stage is the plain birthday approach: wait for two labels that agree in every bit but the top one.",
      ],
      table: {
        caption: "Smallest batch reaching 50% success, by number of stages (label-only simulation, 300 batches per point, seed 7, 26 December 2026; values are estimates with roughly 10% sampling scatter). Best value in each row marked *.",
        headers: ["Label bits n", "1 stage", "2 stages", "3 stages", "4 stages", "5 stages"],
        rows: [
          ["10", "54 *", "64", "160", "640", "3,456"],
          ["16", "456", "224 *", "328", "816", "2,752"],
          ["24", "6,656", "1,536", "1,024 *", "1,632", "3,904"],
          ["32", "112,640", "11,520", "3,776 *", "4,096", "7,936"],
        ],
      },
      after: [
        "The single-stage column grows by about 2^{n/2}, as birthday matching must: from 2^{5.8} at n = 10 to 2^{16.8} at n = 32. The best multi-stage value grows from 2^{5.8} to 2^{11.9} over the same range, and the best number of stages rises from 1 to about 3, slowly, as √n predicts. At n = 32, three stages need about 30 times fewer samples than one stage. These are toy sizes; the trend, not the constants, is the point.",
      ],
    },
    {
      heading: "Regev’s polynomial-space sieve and Kuperberg’s 2011 collimation sieve",
      body: [
        "The first sieve keeps every phase qubit alive until it is paired, so its quantum memory is as large as its running time, 2^{O(√log N)}. Regev’s variant removes the pile. As his paper describes it, each routine waits for l + 4 input qubits, tensors them together, measures a register holding the sum of their labels modulo 2^l, counts classically which bit strings are consistent with the outcome, and, when that count m lies between 2 and 32, projects onto two of them to leave one qubit whose label has l more zero bits. With n = log₂ N split as 1 + kl, k = O(√(n/log n)) and l = O(√(n log n)), the routines nest k deep, quantum space is polynomial in n and the time is 2^{O(√(n log n))}, slightly worse than Kuperberg’s.",
        "Kuperberg’s 2011 paper generalises both. It works with phase vectors Σ_j e^{2πi b(j) s/2^h}|j⟩ of length ℓ, combines r of them, measures the sum of their multipliers modulo 2^m and renumbers the surviving indices, which lowers the height h by m. The paper states that the algorithm is fastest with r = 2, that keeping ℓ = 2 fixed reduces it to Regev’s algorithm, and that following Regev’s depth-first order keeps only one root-to-leaf path in quantum memory. Its abstract gives quantum time exp(O(√log N)), classical space exp(O(√log N)) and quantum space O(log N), and says it runs faster when the classical memory can be read in superposition. The introduction gives a heuristic Õ(2^{√(2 log₂ N)}), from a recursion that Kuperberg marks as unproven, against Õ(3^{√(2 log₃ N)}) for the 2005 algorithm.",
        "Peikert’s 2020 paper takes the collimation sieve further. It collimates on high-order rather than low-order bits, which lets it work for any cyclic group order, not only powers of two, and it supplies a classical simulator, written for arity r = 2, that tracks the labels the quantum computer would see.",
      ],
      table: {
        caption: "Base-2 logarithm of the leading cost terms, computed on 26 December 2026 from the formulas as published, with constants and polylog factors dropped. Real costs differ by those factors.",
        headers: ["n = log₂ N", "Classical √N", "8^{√n} (2005, Thm 3.1)", "3^{√(2 log₃ N)} (2005, Thm 5.1)", "2^{√(2n)} (2011, heuristic)"],
        rows: [
          ["64", "32.0", "24.0", "14.2", "11.3"],
          ["128", "64.0", "33.9", "20.1", "16.0"],
          ["256", "128.0", "48.0", "28.5", "22.6"],
          ["512", "256.0", "67.9", "40.3", "32.0"],
          ["896", "448.0", "89.8", "53.3", "42.3"],
          ["2048", "1024.0", "135.8", "80.6", "64.0"],
        ],
      },
      after: [
        "The identity 3^{√(2 log₃ N)} = 2^{√(2 n log₂ 3)} was checked numerically. Regev’s 2^{O(√(n log n))} is left out of the table because its constant is not given and the √(log n) factor is what distinguishes it.",
      ],
    },
    {
      heading: "From lattices to dihedral cosets: what Regev’s 2003 reduction implies",
      body: [
        "Regev’s 2003 abstract makes two claims. First, the unique shortest vector problem, the version of SVP in which the shortest vector is shorter than all others by a polynomial factor, can be solved by any algorithm for the dihedral hidden subgroup problem that works by coset sampling. Second, the dihedral problem can itself be solved using an average-case subset-sum routine. Together they give a quantum reduction from Θ(n^2.5)-unique-SVP to average-case subset sum, where n is the lattice dimension. Regev’s 2004 polynomial-space paper cites the lattice paper as appearing in SIAM Journal on Computing, volume 33, in 2004.",
        "The direction matters. The reduction says that a fast dihedral algorithm of the coset-sampling kind would yield a fast unique-SVP algorithm. Kuperberg’s sieve is subexponential, so the reduction does not turn it into a polynomial-time lattice algorithm, and none of the sources opened for this page reports a lattice attack derived from the sieve.",
        "Kuperberg notes a different link: his sieve resembles the Ajtai–Kumar–Sivakumar sieve for short lattice vectors and the Blum–Kalai–Wasserman learning sieve. In all three, many noisy objects are paired so that differences cancel blocks of coordinates, and the cost comes from needing enough objects to find matches at every level.",
      ],
    },
    {
      heading: "CSIDH key recovery: the published sieve estimates",
      body: [
        "Childs, Jao and Soukharev posted in December 2010 a quantum algorithm that constructs an isogeny between two elliptic curves over a finite field with the same number of points and the same endomorphism ring, in subexponential time assuming the Generalized Riemann Hypothesis. Their abstract calls it the first non-trivial application of Kuperberg’s hidden shift algorithm, and notes that the fastest known classical algorithm for the task takes exponential time. CSIDH, proposed in 2018, builds its key exchange on the same kind of class-group action, so recovering a CSIDH secret key is a hidden shift problem in a cyclic group.",
        "Bonnetain and Schrottenloher revisited three quantum hidden shift algorithms with attention to non-asymptotic costs, completed the analysis of the Childs–Jao–Soukharev black box, and concluded in their abstract that the parameters proposed by CSIDH’s authors do not meet their expected quantum security. Peikert reports that they analysed a variant of Kuperberg’s first sieve, extrapolated from simulations up to n = 100, and arrived at about 2^32.5 queries and 2^31 qubits for CSIDH-512.",
        "Peikert’s collimation-sieve estimates use the exact CSIDH-512 class group order, N = 3 · 37 · 1407181 · 51593604295295867744293584889 · 31599414504681995853008278745587832204909, about 2^257.1, and recover all but 56 bits of the secret, leaving the rest to classical brute force. His abstract gives about 2^16 quantum evaluations with 2^40 bits of quantumly accessible classical memory for CSIDH-512, and his experiments ran on a few core-days of a commodity server with 128 or 512 GB of RAM. The paper states that this strongly invalidates CSIDH-512’s claimed NIST level 1 security, and that under similar assumptions CSIDH-1024 and CSIDH-1792 also fall short of level 1 except near the high end of NIST’s MAXDEPTH range.",
      ],
      table: {
        caption: "Selected rows of Figure 1 in Peikert’s paper (author’s reported estimates, base-2 logarithms; QRACM sized for a maximum phase-vector length of 8L; T-gate totals assume the oracle costs not much more than the best-case analysis he cites).",
        headers: ["CSIDH", "log N", "log L", "log QRACM bits", "Recursion depth", "log queries", "log T-gates ≤"],
        rows: [
          ["512", "257.1", "23.6", "32", "11", "18.7", "63"],
          ["512", "257.1", "31.3", "40", "8", "15.7", "60"],
          ["512", "257.1", "39.0", "48", "6", "14.1", "58"],
          ["1024", "512", "27.4", "36", "19", "27.9", "76"],
          ["1024", "512", "31.3", "40", "16", "25.5", "74"],
          ["1024", "512", "42.9", "52", "12", "20.8", "69"],
          ["1792", "896", "31.3", "40", "29", "39.2", "90"],
          ["1792", "896", "39.0", "48", "23", "33.2", "84"],
          ["1792", "896", "46.7", "56", "19", "29.2", "80"],
        ],
      },
      after: [
        "Within each parameter set, more memory buys fewer queries: for CSIDH-512, going from 2^32 to 2^48 bits of QRACM cuts the query count from 2^18.7 to 2^14.1. The memory column rises in step with log L, as the caption’s 8L sizing implies. The T-gate column is dominated by the oracle, which Peikert puts at 2^40 to 2^44 T-gates per CSIDH-512 evaluation based on an earlier count of nonlinear bit operations; the sieve’s own share he estimates at 2^38 to 2^47 T-gates.",
      ],
    },
    {
      heading: "What has run on hardware, what is open, and how to judge new claims",
      body: [
        "The closest experiment found for this page is Oliver O’Brien’s November 2026 arXiv paper. On IonQ’s Forte trapped-ion computer, with data taken from 9 to 12 October 2026, it solved hidden subgroup instances in the groups Z_q ⋉ Z_p for primes p ≤ 7, a family that contains dihedral groups as the q = 2 case; the main comparisons are at p = 7 with q = 2 and q = 6. It compared weak Fourier sampling, strong sampling in an adapted basis, strong sampling of adjacent pairs and forgetful abelian sampling over 75 jobs and 153,600 shots, and reports that for p = 7 and q = 6 the noisy hardware beat an exhaustively optimised classical algorithm for up to three oracle queries. Kuperberg’s sieve was not run; the paper names a single combination step as a possible future experiment. No source found for this page reports a quantum run of the sieve itself, and a run on cryptographic sizes would need error correction far beyond current devices.",
        "The central open question is whether the dihedral problem has a polynomial-time quantum algorithm. Childs’s notes point out that the sieve, though built from pairwise steps, amounts to a highly entangled measurement across all its registers, and that Ettinger and Høyer showed such entanglement is not needed information-theoretically; the missing piece is an efficient way to process the samples. They also report the Moore, Russell and Śniady result that sieves of this combining type need 2^{Ω(√n)} queries for the symmetric-group case behind graph isomorphism, so the dihedral success does not carry over there.",
      ],
      bullets: [
        "Ask which group and which oracle. Small dihedral groups solved by Fourier sampling on a few qubits do not exercise the sieve, whose cost lies in combining many samples.",
        "Ask whether a claimed speedup is polynomial or subexponential. 2^{O(√n)} is a large improvement over 2^{n/2} and still far from efficient.",
        "For attack estimates, separate queries, oracle cost, quantum memory and quantumly addressable classical memory. Peikert’s 2^16 queries for CSIDH-512 come with 2^40 bits of QRACM and an oracle of 2^40 or more T-gates per call.",
        "Check whether a figure is proven, heuristic or extrapolated from simulation. Most concrete CSIDH figures are the last kind.",
        "A claim that lattice cryptography falls to the dihedral sieve should explain how it overcomes the polynomial-time requirement in Regev’s reduction.",
      ],
    },
  ],
  refs: [
    {
      title: "A subexponential-time quantum algorithm for the dihedral hidden subgroup problem",
      url: "https://arxiv.org/pdf/quant-ph/0302112",
      publisher: "G. Kuperberg, arXiv:quant-ph/0302112 (2003; SIAM J. Comput. 2005)",
      note: "Opened 26 December 2026. Read the full PDF, and the abstract page for the 14 February 2003 submission and December 2004 revision. Checked the 2^{O(√log N)} time and query bounds and quantum space, the classical O(√N) statement, the phase qubit and X|ψ_k⟩ = |ψ_{−k}⟩, the CNOT extraction of k ± ℓ, Theorem 3.1 (O(8^{√n}) queries for N = 2^n), Theorem 5.1 (Õ(3^{√(2 log₃ N)})), Proposition 6.1 and Theorem 7.1 on hidden shifts, the Ettinger–Høyer description, and the AKS and BKW sieve comparison.",
    },
    {
      title: "A subexponential time algorithm for the dihedral hidden subgroup problem with polynomial space",
      url: "https://arxiv.org/pdf/quant-ph/0406151",
      publisher: "O. Regev, arXiv:quant-ph/0406151 (2004)",
      note: "Opened 26 December 2026. Read the full PDF. Checked the running time 2^{O(√(log N log log N))} with polynomial space, the parameters n = 1 + kl with k = O(√(n/log n)) and l = O(√(n log n)), the routine on l + 4 inputs with the count m between 2 and 32, and the citation of Regev’s lattice paper in SIAM J. Computing 33(3), 2004.",
    },
    {
      title: "Another subexponential-time quantum algorithm for the dihedral hidden subgroup problem",
      url: "https://arxiv.org/pdf/1112.3333",
      publisher: "G. Kuperberg, arXiv:1112.3333 (2011)",
      note: "Opened 26 December 2026. Read the full PDF and abstract page. Checked the 14 December 2011 date, the abstract’s quantum time and classical space exp(O(√log N)) with O(log N) quantum space, the heuristic Õ(2^{√(2 log₂ N)}) against Õ(3^{√(2 log₃ N)}) marked as unproven, phase vectors and collimation, r = 2 being fastest, reduction to Regev’s algorithm at ℓ = 2, and the remark on Childs–Jao–Soukharev.",
    },
    {
      title: "Quantum computation and lattice problems",
      url: "https://arxiv.org/abs/cs/0304005",
      publisher: "O. Regev, arXiv:cs/0304005 (2003)",
      note: "Opened 26 December 2026. Read the abstract page. Checked the 1 April 2003 date, unique SVP solved given a coset-sampling algorithm for the dihedral HSP, the dihedral HSP solved via average-case subset sum, and the resulting quantum reduction from Θ(n^2.5)-unique-SVP to average-case subset sum.",
    },
    {
      title: "Lecture 10: Kuperberg’s algorithm for the dihedral HSP",
      url: "https://www.cs.umd.edu/~amchilds/teaching/w11/l10.pdf",
      publisher: "A. M. Childs, Quantum algorithms course notes, University of Waterloo (Winter 2011)",
      note: "Opened 26 December 2026. Checked the group law, the coset state and phase qubit, the CNOT rule with k + ℓ on outcome 0 and k − ℓ on outcome 1, the Θ(16^{√n}) initial states, m = ⌈√n⌉, the one-eighth retention and the inequality ℓ > m + 3n/m + 1, the remark on Regev’s variant, the entangled-measurement discussion and the Moore–Russell–Śniady lower bound.",
    },
    {
      title: "Constructing elliptic curve isogenies in quantum subexponential time",
      url: "https://arxiv.org/abs/1012.4019",
      publisher: "A. M. Childs, D. Jao, V. Soukharev, arXiv:1012.4019 (2010); J. Math. Cryptol. DOI 10.1515/jmc-2012-0016",
      note: "Opened 26 December 2026. Read the abstract page. Checked the December 2010 submission, the subexponential quantum algorithm under GRH, the reduction to a hidden shift problem, the phrase first non-trivial application of Kuperberg’s algorithm, and the statement that the fastest known classical algorithm takes exponential time.",
    },
    {
      title: "He gives C-sieves on the CSIDH",
      url: "https://eprint.iacr.org/2019/725",
      publisher: "C. Peikert, IACR Cryptology ePrint Archive 2019/725 (Eurocrypt 2020)",
      note: "Opened 26 December 2026. Read the ePrint page. Checked publication at Eurocrypt 2020, the generalisation of the collimation sieve to arbitrary cyclic groups with a classical simulator, about 2^16 quantum evaluations and 2^40 bits of QRACM for CSIDH-512, the prior 2^32.5 and 2^31 estimate, and the conclusions about NIST level 1 for CSIDH-512, -1024 and -1792.",
    },
    {
      title: "He gives C-sieves on the CSIDH (author’s full version)",
      url: "https://web.eecs.umich.edu/~cpeikert/pubs/csidh-sieve.pdf",
      publisher: "C. Peikert, University of Michigan (version dated 23 February 2020)",
      note: "Opened 26 December 2026. Read the full PDF. Copied rows of Figure 1 and its column definitions, the exact CSIDH-512 group order, the all-but-56-bits convention, high-order-bit collimation for arbitrary N, the oracle estimate of 2^40 to 2^44 T-gates, totals of 2^56 to 2^60 T-gates, the sieve share of 2^38 to 2^47, the server resources, and the description of the Bonnetain–Schrottenloher extrapolation.",
    },
    {
      title: "Quantum security analysis of CSIDH",
      url: "https://eprint.iacr.org/2018/537",
      publisher: "X. Bonnetain, A. Schrottenloher, IACR Cryptology ePrint Archive 2018/537 (Eurocrypt 2020)",
      note: "Opened 26 December 2026. Read the ePrint page; the PDF did not load. Checked that it is a major revision of a Eurocrypt 2020 paper, that it studies the non-asymptotic cost of three hidden shift algorithms and the Childs–Jao–Soukharev black box, and its conclusion that CSIDH’s proposed parameters do not meet their expected quantum security.",
    },
    {
      title: "Solving a non-abelian hidden subgroup problem on a trapped-ion quantum computer: the power of the measurement basis",
      url: "https://arxiv.org/pdf/2611.06716",
      publisher: "O. O’Brien, arXiv:2611.06716 (2026)",
      note: "Opened 26 December 2026. Read the full PDF and abstract page. Checked the 5 November 2026 submission, the IonQ Forte device, the groups Z_q ⋉ Z_p with p ≤ 7, data taken 9 to 12 October 2026, 75 jobs and 153,600 shots, the four sampling methods, the claim of beating an optimised classical algorithm for up to three queries at p = 7, q = 6, and that the sieve was not run.",
    },
  ],
};
