import type { DeepProfile } from "../deepTypes";

export const gottesmanConstantOverheadFaultTolerance2014Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "Theorem 1 read slowly: four demands on the code, seven on the world",
      body: [
        "Theorem 1 is a conditional statement, and most misreadings come from dropping one of its conditions. It has two sets of inputs. The first is a family of quantum codes Qᵢ with parameters [[nᵢ, kᵢ]]. The family must be (r, c)-LDPC in the sense of the paper’s Definition 1: every stabilizer generator has weight at most r and every qubit is touched by at most c generators, with r and c not growing along the family. Block sizes must go to infinity while kᵢ/nᵢ tends to a rate R. Consecutive block sizes must not jump too quickly (condition iii, controlled by a constant β). And there must be a decoder which, when the code is hit by initial errors at rate p̃, errors at rate p in each round and syndrome-bit flips at rate q, all below thresholds p₀, p₁ and p₂, fails with probability O(1/g(nᵢ)) for some growing function g and leaves behind physical errors that are still locally stochastic, at rate at most p₀/3.",
        "The second set of inputs is the model of Section 2, which the table lists with the role each assumption plays in the proof as I read the full text. The conclusion then holds for circuits with k logical qubits and f(k) locations, where f is a polynomial that grows more slowly than g(n^α) for the block-size exponent α chosen in Section 7.",
      ],
      table: {
        caption: "The seven assumptions of Section 2 of arXiv:1310.2984v3 (full text read on 30 December 2026) and where the construction leans on each. The right-hand column is this page’s reading.",
        headers: ["Assumption in the paper", "What it says", "Where the construction needs it"],
        rows: [
          ["Stochastic noise", "Faults form a random set with a probability for each set", "Lets errors be treated as Pauli faults at chosen locations"],
          ["No leakage", "Errors stay inside the qubit space", "Syndrome measurement sees every error"],
          ["Parallel operation", "Gates on a constant fraction of qubits at once", "Syndrome rounds on many blocks in one time step"],
          ["Locally decaying noise", "A given set of a faults has probability at most pᵃ", "Cluster counting in the decoder proofs of Section 4"],
          ["Fresh ancillas", "New qubits can be introduced at any time", "Cat states and teleportation ancillas"],
          ["Long-range gates", "Any pair of qubits can interact", "Measuring LDPC checks whose qubits are far apart"],
          ["Fast, reliable classical computation", "No classical errors and zero classical time", "Decoding, possibly in exponential time, without stalling the quantum circuit"],
        ],
      },
      after: [
        "Two points follow from reading the theorem this way. First, nothing in it says such a code family exists with an efficient decoder; the theorem converts any family that meets the conditions into a constant-overhead protocol. Second, the decoder’s running time does not appear anywhere in the qubit bound, because the model makes classical work free. Gottesman says explicitly that exponential classical computation is used only for syndrome decoding, so the theorem even applies to codes with no known efficient decoder.",
      ],
    },
    {
      heading: "Where the qubits go: a worked accounting of Equation 37",
      body: [
        "The central idea of the paper is a bookkeeping argument: if the data sits in blocks of rate R, then k logical qubits need about k/R data qubits, and the proof’s job is to show that everything else (syndrome ancillas, gate ancillas, preparation circuits) can be squeezed into an extra fraction η − 1 that you choose in advance. Equation 37 adds three terms. The first is the data, at most (1 + ω)k/R qubits, where ω allows the actual rate to be a little below R. The second is the error-correction ancillas: (nᵢ − kᵢ)r′ qubits per syndrome measurement, but applied to only one block in every s, with a small correction 1/(1 − Ap) for cat states that fail verification. The third is the gate and preparation machinery, bounded by a term Ck/(Rs′) that the parameter s′ can make small.",
        "Here is a simplified version, done for this page, with ω = 0, the failed-cat correction set to 1 and the third term set aside because the paper shows it shrinks relative to k. The extra fraction is then about (1 − R)r′/s. Take k = 1,000,000 logical qubits, a code family with R = 0.2 (5 physical qubits per logical qubit in the data), and r′ = 8 ancilla qubits per check. These values are chosen for illustration, not taken from the paper.",
      ],
      bullets: [
        "Step 1, data: k/R = 1,000,000/0.2 = 5,000,000 physical qubits.",
        "Step 2, block size: the paper wants blocks just above k^α. With α = 1/2 that is nᵢ ≥ √1,000,000 = 1,000 qubits, so each block holds kᵢ = 0.2 × 1,000 = 200 logical qubits and there are 1,000,000/200 = 5,000 blocks.",
        "Step 3, syndrome ancillas if every block were corrected at once: (n − k)r′ per block is (1,000 − 200) × 8 = 6,400, or 32,000,000 in total, more than six times the data. This is why simultaneous correction would defeat the purpose.",
        "Step 4, correct one block in s = 64 at a time: the ancilla count falls to 32,000,000/64 = 500,000, which is (1 − 0.2) × 8/64 = 0.1 of the data.",
        "Step 5, total: 5,500,000 physical qubits, η = 1.1, or 5.5 physical qubits per logical qubit, and this ratio does not change if k grows to 10⁹ with the same R, r′ and s.",
      ],
      table: {
        caption: "Simplified Eq. (37) accounting with R = 0.2 and r′ = 8 (illustration values; computed for this page in check.py). The storage multiplier c + sl uses c = 3 and l = 10 time steps per syndrome round, also illustration values, from the form of Eq. (18).",
        headers: ["s (blocks per correction cycle)", "η − 1 = (1 − R)r′/s", "Physical per logical qubit", "Idle-error multiplier c + sl"],
        rows: [
          ["8", "0.80", "9.00", "83"],
          ["16", "0.40", "7.00", "163"],
          ["32", "0.20", "6.00", "323"],
          ["64", "0.10", "5.50", "643"],
          ["128", "0.05", "5.25", "1,283"],
        ],
      },
      after: [
        "The last column is the hidden cost. A block that waits s cycles for its turn sits idle for up to sl time steps, and Equation 18 counts those storage errors in the effective data error rate, which grows roughly in proportion to s. Halving η − 1 doubles s and so roughly doubles the effective error rate the decoder must handle. This is the “direct trade-off between tolerance of storage errors and the parameter η” that Gottesman names in his conclusion: the closer you push the overhead to 1/R, the lower the physical error rate must be. In the paper s is set to order 1/(η − 1), which matches the scaling of this toy calculation.",
      ],
    },
    {
      heading: "Why concatenation grows and a fixed-rate block does not",
      body: [
        "To see what Theorem 1 buys, compare it with the textbook concatenation picture. A standard illustration models a code of distance 3 concatenated L times as having logical error rate p_th(p/p_th)^(2^L), where p_th is the threshold. A circuit with more locations needs a smaller error per location, so it needs more levels, and each level multiplies the block size by 7 for the Steane [[7,1,3]] code. The numbers below are an illustration: p = 10⁻³, p_th = 10⁻², a total failure budget of 1 percent, and a circuit with k² logical locations for k logical qubits. Only data qubits are counted for the concatenated code, which flatters it, since real concatenated schemes also need large ancilla blocks.",
      ],
      code: {
        caption: "Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3 (saved as listing.py; output below the code).",
        lines: [
          "p, pth, eps = 1e-3, 1e-2, 0.01      # chosen illustration values",
          "R, r_prime, s = 0.2, 8, 64          # rate, cat-state qubits per check, EC cycle",
          "eta = 1 + (1 - R) * r_prime / s     # simplified reading of Eq. (37)",
          "for k in (10**3, 10**6, 10**9):",
          "    target = eps / k**2             # f(k) = k^2 logical locations",
          "    L = 0",
          "    while pth * (p / pth) ** (2 ** L) > target:",
          "        L += 1",
          "    print(f\"k={k:.0e}  levels={L}  concatenated={7**L:>6}  fixed-rate={eta/R:.2f}\")",
          "",
          "# Output:",
          "# k=1e+03  levels=3  concatenated=   343  fixed-rate=5.50",
          "# k=1e+06  levels=4  concatenated=  2401  fixed-rate=5.50",
          "# k=1e+09  levels=5  concatenated= 16807  fixed-rate=5.50",
        ],
      },
      after: [
        "The concatenated count rises from 343 to 2,401 to 16,807 data qubits per logical qubit as the circuit grows from a thousand to a billion logical qubits, because the required per-location error rate falls from 10⁻⁸ to 10⁻²⁰ and the number of levels rises from 3 to 5. The fixed-rate column stays at 5.5. The growth of the first column is slow, which is why the standard threshold theorem is called polylogarithmic, but it never stops. In the fixed-rate scheme, protection grows instead through the block size nᵢ, which grows with k, while the ratio nᵢ/kᵢ stays fixed. This is the whole trick, and it is why the paper needs code families in which rate and distance can grow together. The comparison is not a forecast for real devices: the concatenated column ignores ancillas, and the fixed-rate column assumes an error rate below the paper’s far smaller proven thresholds.",
      ],
    },
    {
      heading: "The code families Gottesman had to work with in 2013",
      body: [
        "Section 4 of the paper surveys the candidates, and its verdict is that none was fully satisfactory. Hypergraph product codes, built by Tillich and Zémor from two classical codes, have constant rate and distance of order √n but no efficient decoder was known. Two-dimensional hyperbolic surface codes have constant rate and distance of order log n and can be decoded in polynomial time with Edmonds’ matching algorithm, but their logical error falls only polynomially in n. Four-dimensional hyperbolic codes have distance of order n^ε with ε known to be at most 0.3; Hastings had analyzed a decoder that runs in O(log n) depth, but it was shown to suppress errors only polynomially.",
        "The paper gives the rate of a hypergraph product of a classical code of rate R_c with itself as R = R_c²/[1 + (1 − R_c)²]. The table evaluates it, and checks it against explicit block sizes: the product of a classical [n, k] code whose check matrix has n − k independent rows has n² + (n − k)² qubits and k² logical qubits.",
      ],
      table: {
        caption: "Hypergraph product rates from the formula in Gottesman’s Section 4, computed for this page; the example block sizes are this page’s choices, not codes from the paper.",
        headers: ["Classical rate R_c", "Quantum rate R", "Overhead 1/R", "Example product of an [n, k] code"],
        rows: [
          ["0.50", "0.200", "5.00", "[20, 10] gives [[500, 100]]"],
          ["0.75", "0.529", "1.89", "[40, 30] gives [[1700, 900]]"],
          ["0.90", "0.802", "1.25", "[100, 90] gives [[10100, 8100]]"],
          ["0.95", "0.900", "1.11", "not computed as a block"],
        ],
      },
      after: [
        "Why polynomial suppression is not enough: Theorem 3’s bound n(p/p₀)^(d/2) behaves very differently for the two kinds of distance. With p = p₀/10 and d = √n, the bound falls from about 10⁻³ at n = 100 to 4 × 10⁻⁸ at n = 400 and 10⁻⁴⁶ at n = 10,000. With d = log₂ n, the same bound is only about 10⁻² at n = 2¹⁰, 10⁻⁴ at n = 2²⁰ and 10⁻⁶ at n = 2³⁰ (all computed for this page). Theorem 1 needs the block failure 1/g(nᵢ) to beat a polynomial number of locations f(k) with blocks of size only k^α, so the faster decay matters. The paper notes that hyperbolic surface codes still work for any polynomial, at a lower threshold, but the codes with the best suppression were exactly those without fast decoders.",
      ],
    },
    {
      heading: "How small the proven thresholds are, and why that is not the point",
      body: [
        "The thresholds in the paper come from counting connected clusters of faults on graphs built from the code. For decoding with perfect syndromes, the adjacency graph links qubits that share a check, so each qubit has at most z = (r − 1)c neighbours, and Theorem 3 gives p₀ = (2ze)⁻². For the full protocol the syndrome adjacency graph has degree z′ = (r + 1)c, and Equations 16 and 17 give p₀ = p_f = (2z′e)⁻⁴ and p₁ = p₂ = (192z′⁵e⁶)⁻². The table evaluates these for two illustrative choices of (r, c).",
      ],
      table: {
        caption: "Thresholds from the formulas in arXiv:1310.2984v3, Theorem 3 and Eqs. (16)–(17), evaluated for this page; (r, c) values are illustrations. The last row is the authors’ own figure from Fawzi, Grospellier and Leverrier’s CACM version (2021).",
        headers: ["Case", "Degree", "Theorem 3 p₀", "Theorem 1 p₀", "Theorem 1 p₁ = p₂"],
        rows: [
          ["r = 6, c = 3", "z = 15, z′ = 21", "1.5 × 10⁻⁴", "5.9 × 10⁻⁹", "1.0 × 10⁻²³"],
          ["r = 8, c = 4", "z = 28, z′ = 36", "4.3 × 10⁻⁵", "6.8 × 10⁻¹⁰", "4.6 × 10⁻²⁶"],
          ["Quantum expander codes (FGL 2018)", "not comparable", "not stated", "not stated", "about 10⁻⁵⁸ (estimate from the proof)"],
        ],
      },
      after: [
        "Physical two-qubit error rates in current machines are around 10⁻³, so none of these bounds is close to practical. Gottesman’s conclusion explains why that is expected: the counting arguments trade accuracy for simple proofs, and the same arguments applied to the toric code give a threshold far below what simulations show the toric code actually tolerates. The role of these numbers is to prove that some nonzero threshold exists, not to estimate it. The real question for hardware is the circuit-level threshold of specific codes and decoders, which has to be found by simulation, and the paper flags that this is hard for codes whose only decoders take exponential time.",
      ],
    },
    {
      heading: "The time bill and the space–time trade-off in Section 8",
      body: [
        "The protocol pays for its small qubit count in time, for two reasons the paper identifies. Syndrome measurement is repeated T(nᵢ) = dᵢ times per round, and logical gates are applied a few at a time because the ancilla factory is kept small. If at most k^γ gates are done in parallel, the extra qubits for ancillas are O(k^γ nᵢ polylog(nᵢ/ε₀)), which stays sublinear only when γ plus the block-size exponent is below 1. With those exponents near 0 and γ near 1, the time overhead is about k^(1 − γ).",
        "For k = 1,000,000, a time overhead of k^(1 − γ) is 1,000 for γ = 0.5, about 32 for γ = 0.75 and about 4 for γ = 0.9 (computed for this page). Pushing γ up shrinks the time cost but forces small blocks, which fail more often, so the protocol needs a larger computation before it pays off. Gottesman argues that complete parallelism, γ = 1, seems impossible with this approach because the ancillas carry a polylogarithmic overhead relative to the block size.",
        "Section 8 also gives the opposite corner. Using concatenated 7-qubit codes, on which Clifford gates are transversal, together with Knill-style teleported gates, the time overhead can be held to a constant factor: a Bell measurement takes 2 time steps and a possible correction 2 more, for a factor of about 4, plus a small cost for ancilla encoding. But the space overhead is then polylog(k/ε) again. The paper ends Section 8 with the question of whether constant space and constant time can be had together, and that question drove the follow-up work in the next section.",
      ],
    },
    {
      heading: "From conditional theorem to concrete codes, faster protocols and hardware",
      body: [
        "The table lists the main follow-ups opened for this page. Each entry is attributed to its own paper; the descriptions of space and time overhead use the authors’ own terms from their abstracts.",
      ],
      table: {
        caption: "Later work on constant-space-overhead fault tolerance and its hardware, from the arXiv pages opened on 30 December 2026. Overheads are as stated by each paper’s authors.",
        headers: ["Year", "Authors", "Contribution", "Space overhead", "Time overhead"],
        rows: [
          ["2013–2014", "Gottesman", "Conditional theorem; codes with suitable decoders assumed", "Constant (ηk/R)", "Polynomial in circuit size"],
          ["2018", "Fawzi, Grospellier, Leverrier", "Quantum expander codes with small-set-flip decoder, single-shot, logarithmic depth", "Constant, approaching 1 at low error", "Inherits Gottesman’s framework"],
          ["2022 (preprint)", "Yamasaki, Koashi", "Concatenated quantum Hamming codes of growing size", "Constant", "Quasi-polylogarithmic"],
          ["2024 (preprint)", "Tamiya, Koashi, Yamasaki", "qLDPC codes plus concatenated Steane codes; partial circuit reduction", "Constant", "Polylogarithmic, classical time included"],
          ["2024 (preprint)", "Nguyen, Pattison", "Quantum locally testable codes, qLDPC gadgets, Reed–Solomon distillation", "Constant", "About log N, up to sub-polylog factors"],
          ["2023 (preprint)", "Xu and coauthors", "Atom-array architecture moving atoms for nonlocal checks", "Effectively constant in practical regimes (claimed)", "Not a headline figure in the abstract"],
        ],
      },
      after: [
        "Fawzi, Grospellier and Leverrier is the paper that turned Gottesman’s conditional theorem into an unconditional one in his model. Their codes are hypergraph products of classical expander codes, and the decoder is efficient and works from one noisy round of syndrome measurement, which removes the need for d repetitions. Their CACM version (2021) is candid that the threshold from the proof is estimated at around 10⁻⁵⁸ and that the required expander graphs cannot yet be built deterministically and efficiently.",
        "Tamiya, Koashi and Yamasaki’s 2024 paper adds a correction to the record. In their introduction they write that existing analyses of the qLDPC constant-space protocol established error suppression only on specific code blocks and did not account for correlations with the rest of the circuit, leaving the threshold proof incomplete; they also note those analyses assumed classical computation is instantaneous at any scale and that sequential gates give polynomial time overhead. Their partial-circuit-reduction method closes the gap. Nguyen and Pattison report the lowest space-time overhead to date, which they say matches classical fault tolerance up to sub-polylog factors, and conjecture it is optimal in that sense.",
        "On hardware, Xu and coauthors report from simulations that their atom-array scheme overtakes the surface code with several hundred physical qubits at a 10⁻³ error rate and that algorithms with thousands of logical qubits could run on fewer than 10⁵ physical qubits; these are the authors’ projections. The trapped-ion preprint by Tham, Delfosse and coauthors (2026) runs nine codes on one device and reports breakeven-level memory for a qLDPC code with 4 logical qubits in 18 physical qubits, an overhead of 4.5 data qubits per logical qubit at a tiny size. Neither is a test of Theorem 1, which is about the limit of large computations.",
      ],
    },
    {
      heading: "Claims the paper does not make",
      body: [
        "The title is short and the result is easy to overstate. The list below sets common paraphrases against what the text supports.",
      ],
      bullets: [
        "Not shown: that fault tolerance needs only about one physical qubit per logical qubit. The bound is ηk/R; it approaches 1 only with code rates near 1, η near 1, error rates far below the proven thresholds and very large circuits.",
        "Not shown: that suitable codes exist with efficient decoders. In 2013 the theorem was conditional on such a family; the 2018 quantum expander result supplied one.",
        "Not shown: constant overhead in time. Time overhead grows polynomially in this protocol; Section 8 shows constant time is possible only by giving up constant space.",
        "Not shown: a scheme for planar chips with nearest-neighbour gates. Long-range interactions are an explicit assumption.",
        "Not shown: that classical decoding cost can be ignored in practice. It is ignored by assumption, and later papers count it.",
        "Not shown: a resource estimate for any algorithm. The site’s worked resource-estimate lesson uses surface-code numbers because this paper gives no device-level counts.",
      ],
      after: [
        "What the paper did show is still significant: that the polylogarithmic qubit overhead of the standard threshold theorem is not a law of nature, and that the qubit cost of fault tolerance can, in principle, be governed by a single coding-theory number, the rate of the code family.",
      ],
    },
    {
      heading: "Open questions from Section 9 and where they stand",
      body: [
        "Gottesman closed with a short list of problems. The first was to find quantum LDPC codes with exponential error suppression and efficient decoding together; quantum expander codes with small-set-flip decoding answered this in his model in 2018, and the asymptotically good qLDPC codes of Panteleev and Kalachev (2022) widened the choice of families, as the site’s summary of that paper explains. The second was whether subsystem codes, whose high-weight stabilizers are products of low-weight gauge operators, could serve, with the difficulty that gauge operators do not commute. The third was numerical: estimating logical error rates for codes whose decoders take exponential time needs enormous computation, and hyperbolic codes with efficient decoders suppress errors so weakly that very large blocks would be needed.",
        "Two further questions run through the paper. One is geometric locality: whether any constant-overhead approach is compatible with gates only between nearby qubits. Codes with constant rate and growing distance cannot have only short-range checks in two dimensions, so the practical answers so far use hardware with long-range links or movable qubits. The other is the joint space-time question from Section 8. The 2024 protocols reduce time overhead to polylogarithmic or roughly logarithmic while keeping constant space, and Nguyen and Pattison conjecture their scaling is close to optimal, but constant space and constant time together remain unproven in either direction. These are statements about asymptotic scaling; how much of the saving survives at the scale of the first useful machines is an engineering question the 2014 paper does not address.",
      ],
    },
  ],
  refs: [
    {
      title: "Fault-Tolerant Quantum Computation with Constant Overhead (arXiv:1310.2984)",
      url: "https://arxiv.org/abs/1310.2984",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Abstract page: confirmed the title, the single author Daniel Gottesman, submission on 10 October 2013 and revision v3 on 22 July 2014, and the abstract’s claim that the physical-to-logical qubit ratio can stay constant for large circuits using quantum LDPC codes, with overhead set by the code family.",
    },
    {
      title: "Fault-Tolerant Quantum Computation with Constant Overhead, full text v3",
      url: "https://arxiv.org/pdf/1310.2984v3",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Full text read: Perimeter Institute affiliation, the O(m polylog(mT)) restatement and “hundreds or thousands” remark, the seven assumptions of Section 2, Theorem 1 and its conditions, Theorems 3 and 4 with p₀ = (2ze)⁻² and T = d repetitions, the hypergraph product rate formula, Shor-style syndrome measurement with (n − k)r′ qubits and one-in-s scheduling, Eqs. 16–18 and 37, the Section 4 survey of hypergraph product and hyperbolic codes (ε at most 0.3, Hastings’ O(log n)-depth decoder), the phrase “extremely bad” for the proof’s thresholds, the Section 8 statements on k^γ parallel gates, O(k^γ nᵢ polylog(nᵢ/ε₀)) extra qubits and the constant factor 4 for concatenated codes, and the Section 9 open problems and storage-error trade-off.",
    },
    {
      title: "Fault-Tolerant quantum computation with constant overhead (journal record)",
      url: "https://www.rintonpress.com/journals/doi/QIC14.15-16-5.html",
      publisher: "Rinton Press, Quantum Information and Computation",
      note: "Opened 30 December 2026. Checked the journal, volume 14, issues 15 and 16, pages 1338–1371, November 2014, and DOI 10.26421/QIC14.15-16-5.",
    },
    {
      title: "Fault-Tolerance of “Bad” Quantum Low-Density Parity Check Codes (arXiv:1208.2317)",
      url: "https://arxiv.org/abs/1208.2317",
      publisher: "arXiv (Physical Review A 87, 020304)",
      note: "Opened 30 December 2026. Checked authors Kovalev and Pryadko, submission on 11 August 2012, DOI 10.1103/PhysRevA.87.020304, and the abstract’s claim that LDPC families with distance growing as a power of n correct errors below a nonzero error rate, applied to hypergraph product codes.",
    },
    {
      title: "Constant overhead quantum fault-tolerance with quantum expander codes (arXiv:1808.03821)",
      url: "https://arxiv.org/abs/1808.03821",
      publisher: "arXiv (FOCS 2018)",
      note: "Opened 30 December 2026. Checked authors Fawzi, Grospellier and Leverrier, submission on 11 August 2018, DOI 10.1109/FOCS.2018.00076, and the abstract: constant overhead using Gottesman’s framework, overhead approaching 1 at low error rates, an efficient decoder robust to noisy syndromes, single-shot, parallelizable to logarithmic depth.",
    },
    {
      title: "Constant Overhead Quantum Fault Tolerance with Quantum Expander Codes (Research Highlights version)",
      url: "https://cacm.acm.org/magazines/2021/1/249462-constant-overhead-quantum-fault-tolerance-with-quantum-expander-codes/fulltext",
      publisher: "Communications of the ACM",
      note: "Opened 30 December 2026. Checked the description of Gottesman’s result as conditional on codes with good decoding, the local stochastic noise model and error-free classical computation, the small-set-flip decoder, the estimate of about 10⁻⁵⁸ for the threshold that the proof gives (called too small for practical use), and the stated open issues (nonlocal gates, no efficient deterministic expander construction).",
    },
    {
      title: "Time-Efficient Constant-Space-Overhead Fault-Tolerant Quantum Computation (arXiv:2207.08826)",
      url: "https://arxiv.org/abs/2207.08826",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked authors Yamasaki and Koashi, submission on 18 July 2022 (v3 on 28 January 2025), DOI 10.1038/s41567-023-02325-8, and the abstract: the qLDPC protocol’s polynomial time overhead, concatenated quantum Hamming codes, constant space with quasi-polylogarithmic time overhead.",
    },
    {
      title: "Polylog-time- and constant-space-overhead fault-tolerant quantum computation with quantum low-density parity-check codes (arXiv:2411.03683)",
      url: "https://arxiv.org/pdf/2411.03683",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Full text (introduction) and the arXiv abstract page read: authors Tamiya, Koashi and Yamasaki, submitted 6 November 2024 (v2 on 5 December 2024), qLDPC plus concatenated Steane codes, constant space and polylogarithmic time including classical computation, and their statement that earlier analyses left a gap (error suppression shown only on specific blocks), assumed instantaneous classical computation and needed sequential gates.",
    },
    {
      title: "Quantum fault tolerance with constant-space and logarithmic-time overheads (arXiv:2411.03632)",
      url: "https://arxiv.org/abs/2411.03632v2",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked authors Nguyen and Pattison, submission on 6 November 2024 (v2 on 14 August 2025), and the abstract: constant space and roughly logarithmic time overhead, quantum locally testable codes and qLDPC gadgets, Reed–Solomon-based magic state distillation, noiseless classical computation in polyloglog time, and the conjecture of optimality up to sub-polylog factors.",
    },
    {
      title: "Constant-Overhead Fault-Tolerant Quantum Computation with Reconfigurable Atom Arrays (arXiv:2308.08648)",
      url: "https://arxiv.org/abs/2308.08648",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the author list led by Qian Xu, submission on 16 August 2023, and the abstract’s simulated claims: outperforming the surface code with several hundred physical qubits at a 10⁻³ error rate, over ten times qubit savings below 3,000 physical qubits, and thousands of logical qubits on fewer than 10⁵ physical qubits.",
    },
    {
      title: "Breakeven demonstration of quantum low-density parity-check codes (arXiv:2606.06455)",
      url: "https://arxiv.org/abs/2606.06455",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked authors (Tham, Goldman, Debnath and others, with Delfosse), submission on 4 June 2026 (v2 on 14 September 2026), and the abstract: nine codes on one trapped-ion device, a qLDPC code with 4 logical qubits in 18 physical qubits, reported breakeven performance.",
    },
    {
      title: "Quantum Low-Density Parity-Check Codes (arXiv:2103.06309)",
      url: "https://arxiv.org/abs/2103.06309",
      publisher: "arXiv (PRX Quantum 2, 040101)",
      note: "Opened 30 December 2026. Checked authors Breuckmann and Eberhardt, submission on 10 March 2021 (v2 on 25 October 2021), DOI 10.1103/PRXQuantum.2.040101, and the abstract’s scope: qLDPC codes as alternatives to the surface code, product constructions and open problems.",
    },
  ],
};
