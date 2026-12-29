import type { DeepProfile } from "../deepTypes";

export const berryTruncatedTaylorSeries2015Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "The claim in the paper’s own symbols",
      body: [
        "The paper’s input is a Hamiltonian written as H = Σ_(ℓ=1..L) α_ℓ H_ℓ (Eq. 1), where every H_ℓ is unitary and every α_ℓ is positive. That is a promise about access, not about physics: the user must be able to apply each H_ℓ under the control of an index register. For a sum of Pauli strings the promise is automatic, because a Pauli string is both Hermitian and unitary. For a sparse matrix given by an oracle, the paper first rewrites H as an equal-weight sum of 1-sparse self-inverse pieces.",
        "The single number that controls cost is T = (α_1 + … + α_L)t. It plays the role that ‖H‖t plays for product formulas, but it is always at least as large, since ‖H‖ ≤ Σ α_ℓ. The statement then reads, in plain words: e^(−iHt) can be applied to an unknown state with error ε using O(T log(T/ε)/log log(T/ε)) controlled applications of the select(H) operation, with the ancilla and gate costs listed below. Every expression in the table is asymptotic; the paper gives no constants.",
      ],
      table: {
        caption: "What the paper states, with its equation numbers, read from the full text of arXiv:1412.4687 on 29 December 2026. T = (Σ α_ℓ)t; n is the number of system qubits; d is the sparsity.",
        headers: ["Quantity", "Stated cost", "Where in the paper"],
        rows: [
          ["Segments", "r = ⌈T/ln 2⌉, with T/r = ln 2 when T is a multiple of ln 2", "Segmentation paragraph"],
          ["Truncation order", "K = O(log(T/ε)/log log(T/ε)), from the tail condition Σ_(k>K) (ln 2)^k/k! ≤ ε/r", "Eqs. 18 and 19"],
          ["Error of one amplified segment", "O(δ) if |s − 2| and ‖U_e − U_r‖ are O(δ)", "Eqs. 15 and 16"],
          ["Ancilla qubits", "O(log L · log(T/ε)/log log(T/ε))", "Eq. 22"],
          ["Gates to prepare B", "O(L log(T/ε)/log log(T/ε))", "Eq. 23"],
          ["Gates for select(V), Pauli strings", "O(L(n + log L) log(T/ε)/log log(T/ε)) per segment", "Eq. 24"],
          ["Gates per segment, sparse oracle", "O(n log²(T/ε)/log log(T/ε))", "Eq. 25"],
          ["Sparse total (matches the 2013 paper)", "O(τ log(τ/ε)/log log(τ/ε)) queries, τ = d²‖H‖_max t", "Sparse-Hamiltonian paragraph"],
        ],
      },
      after: [
        "Two conditions hide in the small print. The segment length must satisfy r ≥ ‖H‖t, which T/r = ln 2 guarantees because T ≥ ‖H‖t. And the per-segment error must be ε/r, so precision is paid for r times over; that multiplication of time and precision is what later work removed.",
      ],
    },
    {
      heading: "Why ln 2: one amplification round as angle tripling",
      body: [
        "The choice of segment length follows from a short piece of trigonometry. Suppose the LCU circuit W puts the wanted state on the ancilla-zero branch with amplitude 1/s, and suppose the encoded operator U_e is exactly unitary. Write 1/s = sin θ. Ordinary amplitude amplification rotates by 2θ per round, so one round takes the angle from θ to 3θ. The paper’s operator A = −W R W† R W, with R the reflection about the ancilla zero state, does exactly this without reflecting about the unknown input; that is what “oblivious” means.",
        "Eq. 14 of the paper gives the output of one round as (3/s)U_e − (4/s³)U_e U_e† U_e. When U_e is unitary the bracket collapses to (3/s − 4/s³)U_e, and 3 sin θ − 4 sin³ θ is the triple-angle formula for sin 3θ. Certainty needs 3θ = 90°, so θ = 30° and s = 2. Because s ≈ e^(λτ) for a segment of length τ, that means λτ = ln 2 ≈ 0.6931. The table shows what one round does for weight sums near and far from 2, assuming a unitary U_e; it is arithmetic computed for this page, and the next sections show what happens when U_e is not unitary.",
      ],
      table: {
        caption: "One round of oblivious amplitude amplification for an ideal unitary block with amplitude 1/s. Computed for this page on 29 December 2026 from sin θ = 1/s and the triple-angle formula.",
        headers: ["Weight sum s", "Where this s arises", "Angle θ", "Bare success 1/s²", "Angle after one round", "Success after one round"],
        rows: [
          ["2", "Exact target", "30.00°", "0.2500", "90.00°", "1.000000"],
          ["1.998496", "Segment λτ = ln 2 truncated at K = 4", "30.02°", "0.2504", "90.07°", "0.999998"],
          ["1.988878", "Same segment at K = 3", "30.19°", "0.2528", "90.56°", "0.999906"],
          ["1.933374", "Same segment at K = 2", "31.15°", "0.2675", "93.44°", "0.9964"],
          ["1.693147", "Same segment at K = 1", "36.20°", "0.3488", "108.60°", "0.8982"],
          ["1.359117", "Short last segment λτ = 1 − ln 2, K = 4", "47.37°", "0.5414", "142.12°", "0.3771"],
        ],
      },
      after: [
        "The last row is the trap. A short segment has a smaller weight sum, which looks like good news, since the bare success probability is higher. But one round then overshoots 90° and the success probability falls to 0.377. Further rounds would only carry the angle to 5θ, 7θ and so on, which miss 90° as well. This is why the paper treats the final segment separately instead of simply letting it be shorter.",
      ],
    },
    {
      heading: "Choosing K for a segment, traced by hand",
      body: [
        "With λτ = ln 2 fixed, the weights of the truncated series depend only on the order: the order-k part of the expansion carries total weight (ln 2)^k/k!. Those weights are 1, 0.6931, 0.2402, 0.0555, 0.00962, 0.00133, 1.54 × 10⁻⁴, 1.53 × 10⁻⁵, 1.32 × 10⁻⁶, 1.02 × 10⁻⁷ and 7.06 × 10⁻⁹ for k = 0 to 10, computed for this page. Each one is smaller than the last by a factor ln 2/k, which is why the tail collapses faster than any geometric series and why K grows only like log(1/ε)/log log(1/ε).",
        "Take T = 100 and a total error budget ε = 10⁻⁶ as an illustration. Step 1: r = ⌈100/0.6931⌉ = ⌈144.27⌉ = 145 segments. Step 2: each segment may contribute ε/r = 10⁻⁶/145 ≈ 6.90 × 10⁻⁹. Step 3: add up the tail. After K = 9 the remaining weight is 7.53 × 10⁻⁹, slightly too much; after K = 10 it is 4.72 × 10⁻¹⁰, which passes. So K = 10. Step 4: each segment applies W, W† and W, and each contains K = 10 controlled-select(H) steps, so the run uses 3 × 145 × 10 = 4,350 select(H) calls.",
        "The table repeats the calculation over four time scales and three error targets. The last column shows log(T/ε)/log log(T/ε) with natural logarithms, the shape in the paper’s Eq. 18; it is not supposed to equal K, since the O( ) hides constants, but it rises at a similar slow pace.",
      ],
      table: {
        caption: "Smallest truncation order K meeting the paper’s Eq. 19, Σ_(k>K) (ln 2)^k/k! ≤ ε/r with r = ⌈T/ln 2⌉. Computed for this page on 29 December 2026 in Python 3.13.",
        headers: ["T = λt", "Segments r", "K at ε = 10⁻³", "K at ε = 10⁻⁶", "K at ε = 10⁻¹⁰", "select(H) calls 3rK at ε = 10⁻⁶", "log(T/ε)/log log(T/ε) at ε = 10⁻⁶"],
        rows: [
          ["10", "15", "6", "9", "12", "405", "5.80"],
          ["100", "145", "7", "10", "13", "4,350", "6.32"],
          ["1,000", "1,443", "8", "10", "14", "43,290", "6.84"],
          ["10,000", "14,427", "9", "11", "14", "476,091", "7.34"],
        ],
      },
      after: [
        "Reading across a row shows the precision behaviour the paper is known for: going from ε = 10⁻³ to 10⁻¹⁰ at T = 100 moves K from 7 to 13, less than a factor of 2. Reading down a column shows the price: K creeps up with T as well, because every one of the r segments must be accurate to ε/r. The total is therefore slightly more than linear in T at fixed ε.",
      ],
    },
    {
      heading: "A one-qubit segment built in NumPy",
      body: [
        "To see the lemma work on actual matrices, this page builds the complete construction for the one-qubit Hamiltonian H = 0.5 X + 0.3 Y + 0.2 Z, chosen as an illustration. Here λ = 1.0 while ‖H‖ = √(0.25 + 0.09 + 0.04) = 0.6164, so the method’s cost parameter overstates the norm by about 62%. A full segment has τ = ln 2. Every product of up to K Pauli matrices gets its own index label, as in the paper’s Eq. 5, so there are 1 + 3 + 9 + 27 + 81 = 121 labels at K = 4. B is a Householder reflection whose first column holds √(β_j/s), select applies (−i)^k times the product, and the input state is |0⟩.",
        "The results, all computed for this page, are in the table. Three things stand out. The block W restricted to the ancilla-zero subspace equals U_e/s exactly at every K, and the amplified block equals the paper’s Eq. 14 expression (3/s)U_e − (4/s³)U_e U_e† U_e to machine precision. The bare success probability is not exactly 1/s² at low order, because U_e is then visibly non-unitary: at K = 1 it is 0.4125 against 1/s² = 0.3488, and after one round it reaches only 0.7517 rather than the 0.898 an ideal block would give. From K = 3 on, one round lifts roughly one quarter to within 10⁻⁴ of certainty.",
      ],
      table: {
        caption: "One full segment (λτ = ln 2) for H = 0.5 X + 0.3 Y + 0.2 Z, input |0⟩. Errors are operator-norm distances from exact e^(−iHτ). Computed for this page on 29 December 2026 with NumPy 2.5.3 and SciPy 1.18.1.",
        headers: ["K", "Index labels", "Weight sum s", "Bare success", "After one round", "Amplified error", "Truncation error ‖U_e − e^(−iHτ)‖", "Tail bound used by Eq. 19"],
        rows: [
          ["1", "4", "1.693147", "0.4125", "0.7517", "1.35 × 10⁻¹", "9.08 × 10⁻²", "3.07 × 10⁻¹"],
          ["2", "13", "1.933374", "0.2698", "0.9954", "1.24 × 10⁻²", "1.30 × 10⁻²", "6.66 × 10⁻²"],
          ["3", "40", "1.988878", "0.2521", "0.99994", "4.66 × 10⁻⁴", "1.39 × 10⁻³", "1.11 × 10⁻²"],
          ["4", "121", "1.998496", "0.2504", "0.9999985", "1.11 × 10⁻⁴", "1.19 × 10⁻⁴", "1.50 × 10⁻³"],
          ["5", "364", "1.999829", "0.2500", "0.99999997", "3.02 × 10⁻⁶", "8.44 × 10⁻⁶", "1.71 × 10⁻⁴"],
        ],
      },
      code: {
        caption: "Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3 (SciPy 1.18.1 for expm). A full segment and the short last segment of a T = 1 run, each without and with padding the weights to s = 2.",
        lines: [
          "segment with lambda*tau = 0.6931",
          "pad=False  s=1.9985  bare=0.2504  after OAA=1.0000  error=1.1e-04",
          "pad=True  s=2.0000  bare=0.2500  after OAA=1.0000  error=1.1e-04",
          "segment with lambda*tau = 0.3069",
          "pad=False  s=1.3591  bare=0.5414  after OAA=0.3771  error=3.9e-01",
          "pad=True  s=2.0000  bare=0.2500  after OAA=1.0000  error=2.0e-06",
        ],
      },
      after: [
        "The listing above is the printed output of a 23-line script saved with this page’s checks; it rebuilds the K = 4 circuit and runs both segments. For the full segment, padding hardly matters, because s is already within 0.0015 of 2. For the short last segment of a run with T = 1 (λτ = 1 − ln 2 = 0.3069), the unpadded circuit overshoots exactly as the angle table predicted, ending with success probability 0.377 and an error of 0.39. Padding the weights with two dummy terms of weight (2 − s)/2 each, one applying 1 and one applying −1, adds nothing to the operator but raises s to exactly 2; then one round gives success 1.0000 and the error falls to the truncation error, 2.0 × 10⁻⁶. This is one concrete way to realise the extra ancilla qubit the paper mentions for the final segment.",
        "The last two columns of the table also show how cautious Eq. 19 is. At K = 4 the tail bound is 1.50 × 10⁻³ while the true truncation error is 1.19 × 10⁻⁴, about 13 times smaller, because the bound is written in terms of λ = 1 and the actual norm is 0.6164. On this example the paper’s rule would ask for one or two more orders than needed.",
      ],
    },
    {
      heading: "Counting registers and select calls",
      body: [
        "The NumPy model above gives each product its own label, which needs ⌈log₂ 121⌉ = 7 ancilla qubits at K = 4 but a state preparation over 121 amplitudes with products precomputed. The paper uses a layout that scales better for a circuit. A K-qubit unary register holds the order k as k ones followed by zeros. K further registers, each of ⌈log₂ L⌉ qubits, hold the indices ℓ_1 to ℓ_K. The κ-th controlled-select(H) fires only if the κ-th unary bit is set, and applies −iH_ℓκ from the κ-th index register. Registers beyond position k are ignored. For L = 3 and K = 4 that is 4 + 4 × 2 = 12 ancilla qubits, computed for this page, against the single system qubit.",
        "Per segment the circuit then uses 3K controlled-select(H) operations (K in each of W, W† and W) and three state preparations. Each select(H) over L Pauli strings is a chain of L multi-controlled Paulis in the simplest construction, which the paper costs at O(L(n + log L)). Multiplying gives the Eq. 24 count, and multiplying by r gives the total.",
      ],
      bullets: [
        "Childs, Maslov, Nam, Ross and Su (2017) compiled the method in full for a 50-spin Heisenberg chain with random fields, t = 50 and ε = 10⁻³, and report 171 qubits, against 67 for quantum signal processing and 50 for product formulas.",
        "The same authors report that a binary-tree walk for select(V) reduced CNOT and T counts by a factor of 5 to 9 for 10 to 100 spins compared with a naive implementation, and that the ancilla count made full classical simulation of larger Taylor circuits too expensive, so they tested the subroutines separately.",
        "Sze and coauthors at Quantinuum (2025) give the two-qubit gate count of their multiplexor-based select as 2^⌈log₂ L⌉(2n + 1) − n − 2. For their reduced propagator, with at most 11 Pauli strings on n = 5 qubits, that is 16 × 11 − 7 = 169, which this page recomputed and which is close to the 175 to 180 two-qubit gates the authors list in their Table I.",
      ],
    },
    {
      heading: "Against Suzuki formulas: a bound-to-bound comparison",
      body: [
        "The usual way to show the precision gain is to put the Taylor count next to a product-formula count. This page does that with published worst-case bounds on both sides, for an illustrative Hamiltonian of m = L = 10 terms with unit weights, so that λ = 10, and with ‖H‖ taken as large as λ allows. For Suzuki’s formula of order 2k the column gives Theorem 1 of Berry, Ahokas, Cleve and Sanders (2007), N_exp ≤ 2m · 5^(2k) · (mτ)^(1+1/2k)/ε^(1/2k) with τ = ‖H‖t. For the Taylor method the column gives 3rK × L controlled single-term operations, using the K rule from the previous section and the simplest select(H).",
        "Both columns count applications of single terms, so the units roughly agree, but they are not gate counts and the comparison flatters the Taylor method in one way and hurts it in another. The Suzuki bound is known to be very loose; the factor 5^(2k) alone is 25 at second order and 15,625 at sixth. The Taylor count omits the state preparations and the 35 to 70 extra qubits it needs.",
      ],
      table: {
        caption: "Worst-case single-term operation counts for m = L = 10 unit-weight terms. Suzuki columns: Theorem 1 of Berry, Ahokas, Cleve and Sanders (2007) at orders 2, 4 and 6. Taylor columns: 3rKL with K from Eq. 19 of Berry et al. (2015), and ancillas K + K⌈log₂ L⌉. Computed for this page on 29 December 2026.",
        headers: ["T = ‖H‖t", "ε", "Suzuki order 2", "Suzuki order 4", "Suzuki order 6", "Best order by the 2007 rule", "Taylor 3rKL", "Taylor ancillas"],
        rows: [
          ["100", "10⁻³", "5.0 × 10⁸", "3.9 × 10⁸", "3.1 × 10⁹", "4", "30,450", "35"],
          ["100", "10⁻⁶", "1.6 × 10¹⁰", "2.2 × 10⁹", "9.9 × 10⁹", "6 (rule); 4 is lower here", "43,500", "50"],
          ["100", "10⁻¹⁰", "1.6 × 10¹²", "2.2 × 10¹⁰", "4.6 × 10¹⁰", "6 (rule); 4 is lower here", "56,550", "65"],
          ["1,000", "10⁻³", "1.6 × 10¹⁰", "7.0 × 10⁹", "4.6 × 10¹⁰", "6 (rule); 4 is lower here", "346,320", "40"],
          ["1,000", "10⁻⁶", "5.0 × 10¹¹", "3.9 × 10¹⁰", "1.5 × 10¹¹", "6 (rule); 4 is lower here", "432,900", "50"],
          ["1,000", "10⁻¹⁰", "5.0 × 10¹³", "3.9 × 10¹¹", "6.7 × 10¹¹", "6 (rule); 4 is lower here", "606,060", "70"],
        ],
      },
      after: [
        "The 2007 rule picks k = round(½√(log₅(mτ/ε)) + 1), which gives k = 2 (fourth order) for the first row and k = 3 (sixth order) for the others; the computed bounds show that fourth order is actually lower at these sizes, because the rule minimises a smoothed version of the bound. The precision columns tell the main story. At T = 100, moving from ε = 10⁻³ to 10⁻¹⁰ multiplies the second-order bound by 10^3.5 ≈ 3,162, exactly the (1/ε)^(1/2) scaling, but multiplies the Taylor count by only 1.86.",
        "What the table does not say is that the Taylor method wins in practice. Childs, Maslov, Nam, Ross and Su found the opposite for their benchmark: higher-order product formulas were preferred when empirical error estimates were acceptable, and among rigorously bounded methods quantum signal processing beat the Taylor series. The 2007 bound also ignores locality: Dalzell and coauthors’ survey quotes a later product-formula bound of O((Nt)^(1+1/2k)/ε^(1/2k)) gates for nearest-neighbour spin lattices, which would shrink the Suzuki columns for such models.",
      ],
    },
    {
      heading: "From fractional queries to qubitization: where this paper sits",
      body: [
        "The 2014 preprint is the middle of a three-year run of papers by overlapping author groups. The 2013 paper had already proved the logarithmic precision cost, but through an unconventional query model and with error O(√δ) per segment. This paper showed the same cost follows from applying the Taylor series with LCU, and sharpened the per-segment error to O(δ). Three weeks after this preprint, Berry, Childs and Kothari combined LCU with quantum walks to make the sparsity dependence nearly optimal as well.",
        "The next step separated time from precision. Novo and Berry added a correction operator to the Taylor method and report cost O(T log T/log log T + log(1/ε)); in their full text the price is more segments (r > 4T rather than about T/ln 2, roughly 2.8 times more by this page’s arithmetic, since 4 ln 2 ≈ 2.77) and an extra ancilla register. Low and Chuang’s qubitization then reached O(t + log(1/ε)) queries with at most two extra ancillas by turning the same prepare–select pair into a quantum walk and shaping its spectrum with quantum signal processing.",
      ],
      table: {
        caption: "Selected predecessors and successors, with the costs their own abstracts or full texts state. All pages opened on 29 December 2026.",
        headers: ["Year", "Authors", "Idea", "Stated cost", "Source"],
        rows: [
          ["2007", "Berry, Ahokas, Cleve, Sanders", "High-order Suzuki formulas for sparse H", "O((log* n) t^(1+1/2k)) queries for any k", "Abstract, arXiv quant-ph/0508139"],
          ["2012", "Childs, Wiebe", "Linear combinations of unitaries", "Better error dependence than earlier methods (no single formula in abstract)", "Abstract, arXiv 1202.5822"],
          ["2013", "Berry, Childs, Cleve, Kothari, Somma", "Fractional queries plus oblivious amplification", "O(τ log(τ/ε)/log log(τ/ε)) queries, τ = d²‖H‖_max t", "Abstract, arXiv 1312.1414"],
          ["2014", "Same five authors (this paper)", "Truncated Taylor series with LCU", "Same, with T = (Σ α_ℓ)t for LCU input", "Full text, arXiv 1412.4687"],
          ["2015", "Berry, Childs, Kothari", "LCU of quantum walk steps, Bessel weights", "Nearly linear in t·d·‖H‖_max, logarithmic in 1/ε", "Abstract, arXiv 1501.01715"],
          ["2015", "Babbush, Berry, Kivlichan, Wei, Love, Aspuru-Guzik", "Taylor method for second-quantized chemistry", "Õ(N⁸t) gates; Õ(N⁵t) with on-the-fly integrals", "Abstract, arXiv 1506.01020"],
          ["2016", "Novo, Berry", "Taylor series plus a weight-correcting step", "O(T log T/log log T + log(1/ε))", "Full text, arXiv 1611.10033"],
          ["2016", "Low, Chuang", "Qubitization", "O(t + log(1/ε)) queries, at most 2 extra ancillas", "Abstract, arXiv 1610.06546"],
          ["2018", "Low, Wiebe", "Truncated Dyson series in the interaction picture", "Plane-wave chemistry Õ(N^(11/3)t) to Õ(N²t)", "Abstract, arXiv 1805.00675"],
        ],
      },
      after: [
        "The table shows why the paper is still read even though its headline cost has been beaten. Every later row except the 2007 one uses an LCU-style prepare–select pair, and the interaction-picture method uses the Taylor construction almost unchanged, with time-ordered integrals in place of powers of H.",
      ],
    },
    {
      heading: "What the paper is often taken to say, and what it does not",
      body: [
        "Several loose readings of the result circulate; each is easy to check against the text.",
      ],
      bullets: [
        "“Optimal Hamiltonian simulation.” The paper calls the dependence on precision optimal, citing the 2013 lower bound. It does not claim optimal dependence on time, sparsity or the number of terms, and its time and precision costs multiply rather than add.",
        "“Exponentially faster than Trotter.” The improvement is exponential in the dependence on 1/ε: log(1/ε) against a power of 1/ε. At fixed modest precision the two can be comparable, and compiled benchmarks have favoured product formulas.",
        "“The cost depends on ‖H‖t.” It depends on T = (Σ α_ℓ)t, which can be much larger than ‖H‖t when terms cancel; in the one-qubit example on this page the ratio is 1/0.6164 ≈ 1.62.",
        "“The method is probabilistic.” The bare LCU step is, but each segment is made near-deterministic by one amplification round, with error O(δ); failure is part of the error budget, not a repeat-until-success loop.",
        "“It needs a few ancillas.” The ancilla count grows with K and log L, and compiled versions have needed more than three times as many qubits as the system itself.",
        "“The paper includes numerical tests.” It contains no simulations, figures or constant-factor counts; the numbers on this page were computed here.",
      ],
    },
    {
      heading: "Questions the method leaves open",
      body: [
        "Some questions are about constants rather than asymptotics. The rule in Eq. 19 uses λ, which overstates the norm, and the worst-case tail; the one-qubit example here needed one or two orders fewer than the rule asks for. Childs and coauthors tried a partial empirical bound on the Taylor remainder and report that it gave no significant improvement, so how far below the worst case a real Taylor circuit can safely be truncated is not settled in the sources opened for this page.",
        "Others are about where the method still makes sense. Sze and coauthors argue that their multiplexor select is best suited to small and early fault-tolerant machines and expect unary iteration to win once registers reach roughly 100 qubits; they also note that they did not quantify the truncation error in their hardware runs. Whether any useful problem sits in a range where a Taylor circuit beats both product formulas and qubitization remains unshown. The paper’s lasting contribution may be its tools rather than its algorithm: the habit of writing an operator as a positive sum of unitaries, and the lemma that one round of amplification can make that sum act deterministically.",
      ],
    },
  ],
  refs: [
    { title: "Simulating Hamiltonian dynamics with a truncated Taylor series", url: "https://arxiv.org/abs/1412.4687", publisher: "arXiv 1412.4687, D. W. Berry, A. M. Childs, R. Cleve, R. Kothari, R. D. Somma (submitted 15 December 2014); Physical Review Letters 114, 090502 (DOI 10.1103/PhysRevLett.114.090502)", note: "Opened 29 December 2026. Abstract page for title, authors, the single version dated 15 December 2014 and the DOI. Also opened the full text at arxiv.org/pdf/1412.4687 and checked the affiliations, Eqs. 1 to 3, the segmentation with T/r = ln 2 and r = ⌈T/ln 2⌉ with an extra ancilla for the last segment, Eqs. 5 to 11 (LCU construction), Eqs. 12 to 16 (oblivious amplification and its robust form with O(δ) error, against O(√δ) in the earlier paper), Eqs. 18 and 19 (choice of K), the unary register, Eqs. 22 to 25 (ancilla and gate counts), the sparse-Hamiltonian paragraph, the time-dependent sketch, and the absence of figures." },
    { title: "Exponential improvement in precision for simulating sparse Hamiltonians", url: "https://arxiv.org/abs/1312.1414", publisher: "arXiv 1312.1414, D. W. Berry, A. M. Childs, R. Cleve, R. Kothari, R. D. Somma (v1 5 December 2013, v2 7 October 2014); DOI 10.1145/2591796.2591854", note: "Opened 29 December 2026. Abstract page: query cost O(τ log(τ/ε)/log log(τ/ε)) with τ = d²‖H‖_max t, gate cost O(τ log²(τ/ε)/log log(τ/ε) · n), the route through continuous and fractional queries, oblivious amplitude amplification without reflecting about the input, and new lower bounds showing optimality in the error." },
    { title: "Efficient quantum algorithms for simulating sparse Hamiltonians (full text)", url: "https://arxiv.org/pdf/quant-ph/0508139", publisher: "arXiv quant-ph/0508139, D. W. Berry, G. Ahokas, R. Cleve, B. C. Sanders; Communications in Mathematical Physics 270, 359 (2007)", note: "Opened 29 December 2026. Abstract page for dates and journal, and the full text for Theorem 1, N_exp ≤ 2m · 5^(2k)(mτ)^(1+1/2k)/ε^(1/2k) with τ = ‖H‖t, valid for ε ≤ 1 ≤ 2m5^(k−1)τ, the rule k = round(½√(log₅(mτ/ε)) + 1) and the resulting k-independent bound, used for this page’s comparison table." },
    { title: "Hamiltonian simulation using linear combinations of unitary operations", url: "https://arxiv.org/abs/1202.5822", publisher: "arXiv 1202.5822, A. M. Childs, N. Wiebe (27 February 2012); Quantum Information and Computation 12, 901–924 (2012)", note: "Opened 29 December 2026. Abstract page: simulation by adding rather than multiplying unitaries, the claim of better error dependence than earlier methods, and the near-deterministic combination of nearby unitaries; journal reference." },
    { title: "Hamiltonian simulation with nearly optimal dependence on all parameters", url: "https://arxiv.org/abs/1501.01715", publisher: "arXiv 1501.01715, D. W. Berry, A. M. Childs, R. Kothari (v1 8 January 2015, v3 7 December 2015); DOI 10.1109/FOCS.2015.54", note: "Opened 29 December 2026. Abstract page: linear combination of quantum walk steps with Bessel-function coefficients, cost logarithmic in 1/ε and nearly linear in the product of time, sparsity and largest entry, and a lower bound ruling out sublinear dependence on that product." },
    { title: "Exponentially more precise quantum simulation of fermions I: Quantum chemistry in second quantization", url: "https://arxiv.org/abs/1506.01020", publisher: "arXiv 1506.01020, R. Babbush, D. W. Berry, I. D. Kivlichan, A. Y. Wei, P. J. Love, A. Aspuru-Guzik (v1 2 June 2015, v2 28 September 2015); DOI 10.1088/1367-2630/18/3/033032", note: "Opened 29 December 2026. Abstract page: use of the truncated Taylor series technique for molecules in second quantization with O(N) qubits, at most Õ(N⁸t) gates for the first algorithm and Õ(N⁵t) for the version computing integrals on the fly." },
    { title: "Improved Hamiltonian simulation via a truncated Taylor series and corrections (full text)", url: "https://arxiv.org/pdf/1611.10033", publisher: "arXiv 1611.10033, L. Novo, D. W. Berry (30 November 2016)", note: "Opened 29 December 2026. Abstract page and full text: the correction operator that fixes the series weights, the cost O(T log T/log log T + log(1/ε)) against the original product form, the choice r > 4T, the extra ancilla register and the close-to-quadratic gain when ε ≈ exp(−T)." },
    { title: "Hamiltonian simulation by qubitization", url: "https://arxiv.org/abs/1610.06546", publisher: "arXiv 1610.06546, G. H. Low, I. L. Chuang (v1 20 October 2016, v3 11 July 2019); Quantum (DOI 10.22331/q-2019-07-12-163)", note: "Opened 29 December 2026. Abstract page: H as the projection of a unitary oracle onto a prepared state, O(t + log(1/ε)) queries claimed optimal, at most two additional ancilla qubits, and the statement that the method subsumes LCU-based and sparse approaches." },
    { title: "Hamiltonian simulation in the interaction picture", url: "https://arxiv.org/abs/1805.00675", publisher: "arXiv 1805.00675, G. H. Low, N. Wiebe (v1 2 May 2018, v2 6 June 2019)", note: "Opened 29 December 2026. Abstract page: truncated Dyson series for time-dependent dynamics applied in the interaction picture, plane-wave chemistry cost from Õ(N^(11/3)t) to Õ(N²t), and a quadratic query improvement for sparse time-dependent Hamiltonians." },
    { title: "Toward the first quantum simulation with quantum speedup (full text)", url: "https://arxiv.org/pdf/1711.10980", publisher: "arXiv 1711.10980, A. M. Childs, D. Maslov, Y. Nam, N. J. Ross, Y. Su (29 November 2017); DOI 10.1073/pnas.1801723115", note: "Opened 29 December 2026. Abstract page and full text: Heisenberg chain with random z field, h = 1, t = n, ε = 10⁻³; 171 qubits for the Taylor series algorithm at n = 50 against 67 for QSP and 50 for product formulas; QSP preferred over the Taylor method in qubits and gates; the binary-tree select giving 5 to 9 times fewer CNOT and T gates for 10 to 100 spins; subroutines tested separately; no useful empirical Taylor error bound found." },
    { title: "Hamiltonian dynamics simulation using linear combination of unitaries on an ion trap quantum computer (full text)", url: "https://arxiv.org/pdf/2501.18515", publisher: "arXiv 2501.18515, M. W. Sze, Y. Tang, S. Dilkes, D. Muñoz Ramo, R. Duncan, N. Fitzpatrick (v1 30 January 2025, v2 7 February 2025)", note: "Opened 29 December 2026. Abstract page and full text: Quantinuum H1-1 with 5 system and 4 ancilla qubits, two-cavity Rabi–Hubbard model with 49 Pauli terms, Taylor order K = 8, at most 11 Pauli strings after pre-selection, postselection in the hardware runs with amplification tested only in emulation, the two-qubit gate formula 2^⌈log₂ L⌉(2n + 1) − n − 2, 175 to 180 two-qubit gates in Table I, and the authors’ stated limitations." },
    { title: "Quantum algorithms: A survey of applications and end-to-end complexities", url: "https://arxiv.org/abs/2310.03011", publisher: "arXiv 2310.03011, A. M. Dalzell, S. McArdle, M. Berta and 10 others (v1 4 October 2023, v2 5 August 2025); DOI 10.1017/9781009639651", note: "Opened 29 December 2026. Abstract page for scope and dates, and the full text at arxiv.org/pdf/2310.03011, where the table of contents lists Section 11.3, Taylor and Dyson series (linear combination of unitaries), among the time-independent Hamiltonian simulation methods, and the spin-model section compares product-formula and LCU-plus-QSP gate complexities." },
  ],
};
