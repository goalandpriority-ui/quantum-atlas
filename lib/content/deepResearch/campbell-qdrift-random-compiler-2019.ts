import type { DeepProfile } from "../deepTypes";

export const campbellQdriftRandomCompiler2019Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "The claim in plain words: what is bounded, in which norm, for which circuits",
      body: [
        "Stated carefully, Campbell’s result says this. Take any Hamiltonian written as H = Σ h_j H_j with positive weights and terms of unit norm, and let λ be the sum of the weights. Build a random circuit of N gates by drawing each gate independently, term j with probability h_j/λ, and rotating about it by τ = λt/N. Then the channel you get by averaging over all possible circuits differs from the ideal evolution by at most (2λ²t²/N)e^(2λt/N) in diamond distance. Nothing in that statement mentions how many terms there are, how they commute, or how large the largest one is.",
        "Three features of the statement do most of the work and are often lost in summaries. First, the object being bounded is a channel, the average over circuits, not any one circuit. Second, the distance is the diamond distance with a factor of one half, so a value ε means that no measurement, even one using an entangled reference system, can tell the two channels apart with bias larger than ε. Third, the weights enter only through λ and the sampling probabilities; the angle of every gate is the same, which also means a fault-tolerant compiler has only one rotation angle to synthesize.",
        "The paper’s numerical claims rest on this bound and on the Trotter bounds collected in its appendix C. The table gathers every number the letter reports, so that they can be quoted with their conditions attached.",
      ],
      table: {
        caption: "Numbers reported in Campbell’s paper (arXiv:1811.08017 full text, opened 29 December 2026); all comparisons are ratios of rigorous upper bounds",
        headers: ["Quantity", "Setting", "Reported value"],
        rows: [
          ["Gate-count saving, propane (STO-3G)", "ε = 10⁻³, t = 6,000, against best of four Suzuki orders", "591×"],
          ["Gate-count saving, carbon dioxide (6-31G)", "Same", "306×"],
          ["Gate-count saving, ethane (6-31G, 60 qubits)", "Same", "1,006×"],
          ["Range stated in the abstract", "Precision 10⁻³", "306× to 1,591×"],
          ["Crossover time with prior methods", "Same molecules", "t ≈ 10⁷ to 10⁸, about 10²³ to 10²⁵ gates"],
          ["Phase-estimation savings", "δ_E = 10⁻⁴, failure probability 5%, against randomized second-order Trotter", "1,406×, 304×, 789×"],
          ["Phase-estimation advantage vanishes", "Failure probability lowered", "Around P_f ≈ 10⁻⁴ to 10⁻⁵"],
          ["Phase-estimation gate bound", "Appendix E, Eq. E14", "(27π²/2) λ²/(δ_E² P_f³) ≈ 133 λ²/(δ_E² P_f³)"],
        ],
      },
      after: [
        "The constant 27π²/2 evaluates to 133.24, so the rounding to 133 in the paper is correct (computed for this page). The paper does not say which molecule each phase-estimation saving belongs to, and it does not print λ, Λ or L for any molecule, so none of the ratios can be rebuilt from the text alone.",
      ],
    },
    {
      heading: "One averaged gate on a 12-term model: the first-order match, checked",
      body: [
        "To see the mechanism with exact numbers, this page uses its own small model, chosen as an illustration and not taken from the paper: three qubits and twelve Pauli strings, ZZI, XII, IXI, IZZ, YIY, IIX, XYZ, ZXY, YYI, IYX, XZX and ZIZ, with weights halving down the list, 1, 1/2, 1/4 and so on to 1/2048. So L = 12, Λ = 1 and λ = 1.99951, while the largest eigenvalue of H in absolute value is 1.3341. The three largest terms carry weight 1.75, and the six smallest carry only 0.0308 between them. Of the 66 pairs of terms, 35 anticommute, so the terms are far from commuting. The selection probabilities run from 0.50012 for ZZI down to 0.00024 for ZIZ.",
        "Campbell’s argument says that one averaged gate, Σ p_j (conjugation by e^(−iτP_j)), agrees with the ideal short step e^(−iHt/N) to first order, and that the leftover is of size at most about 2λ²t²/N². On a three-qubit model both channels are 64 × 64 matrices, so the leftover can be measured directly. This page brackets its diamond distance from both sides: the upper value is half the largest eigenvalue of the output-traced absolute Choi matrix, a standard upper bound, and the lower value is the largest output trace distance found by alternating optimization over entangled inputs. On a pair of unitary channels, where an exact formula exists, the two methods gave 0.120963 and 0.124643 around the exact value 0.120965.",
      ],
      table: {
        caption: "Diamond distance of one averaged qDRIFT gate from the ideal step, 12-term model, t = 1 (computed 29 December 2026 with NumPy 2.5.3 and SciPy 1.18.1)",
        headers: ["N", "Gate angle τ = λt/N", "Measured δ (upper bracket)", "N² × δ", "Campbell’s per-gate bound (2λ²t²/N²)e^(2λt/N)"],
        rows: [
          ["10", "0.19995", "3.073 × 10⁻²", "3.073", "1.193 × 10⁻¹"],
          ["100", "0.019995", "3.113 × 10⁻⁴", "3.113", "8.322 × 10⁻⁴"],
          ["1,000", "0.0019995", "3.114 × 10⁻⁶", "3.114", "8.028 × 10⁻⁶"],
        ],
      },
      after: [
        "The column N² × δ settles at 3.11, so the per-gate error is quadratic in the angle, exactly as the first-order match predicts. Campbell’s constant is 2λ² = 7.996, so his per-gate bound is cautious by a factor of about 2.6 for this model; the ratio 3.11/7.996 is 0.389. The next sections also show that the whole-circuit error at large N is 3.12/N, matching N times the per-gate error: in the averaged channel, gate errors really do add up linearly, the step that the bound relies on.",
      ],
    },
    {
      heading: "Worked example: equal gate budgets at t = 1, qDRIFT against first-order Trotter",
      body: [
        "The fair way to compare a random compiler with a deterministic one is at the same number of rotations. A first-order Trotter step on this model costs 12 rotations, so a budget of G gates buys r = G/12 Trotter steps or N = G qDRIFT gates. The Trotter error is computed exactly: the diamond distance between two unitary channels is √(1 − ν²), where ν is the distance from the origin to the convex hull of the eigenvalues of U†V. The qDRIFT error is the bracketed diamond distance of the averaged channel, which is what Campbell bounds. A third column applies Campbell’s own fairness step for Trotter, dropping the smallest terms whose weights sum to at most the target; for ε = 10⁻² that removes the last four terms, weight 0.00732, leaving 8 rotations per step.",
        "Trace the smallest budget by hand. With G = 24 the qDRIFT circuit has 24 gates of angle τ = 1.99951/24 = 0.0833 each. On average 12.0 of them land on ZZI, 6.0 on XII, 3.0 on IXI, and the remaining nine terms share 3.0 draws. The smallest term, ZIZ, is expected 0.0059 times, so it appears in only about one circuit in 171; over many circuits it still receives its share of the evolution. The Trotter circuit instead makes two full sweeps of all twelve terms with step 0.5. Its error is 0.294, while the averaged qDRIFT channel’s is between 0.118 and 0.120.",
      ],
      table: {
        caption: "Error at equal gate count G, 12-term model, t = 1; d◇ = ½‖·‖◇ (computed 29 December 2026 with NumPy 2.5.3 and SciPy 1.18.1)",
        headers: ["Gates G", "qDRIFT averaged channel d◇ (lower to upper)", "First-order Trotter, all 12 terms (r = G/12)", "First-order Trotter, 8 largest terms (r = G/8)", "Campbell’s bound at N = G", "Trotter ÷ qDRIFT"],
        rows: [
          ["24", "0.1183 to 0.1201", "0.2940", "0.1934", "0.3936", "2.45"],
          ["48", "0.06151 to 0.06237", "0.1454", "0.09637", "0.1811", "2.33"],
          ["120", "0.02521 to 0.02554", "0.05797", "0.03883", "0.06890", "2.27"],
          ["240", "0.01271 to 0.01287", "0.02897", "0.01992", "0.03390", "2.25"],
          ["480", "0.006380 to 0.006460", "0.01448", "0.01092", "0.01680", "2.24"],
          ["1,200", "0.002560 to 0.002590", "0.005790", "0.006710", "0.006700", "2.24"],
          ["2,400", "0.001280 to 0.001300", "0.002900", "0.005950", "0.003300", "2.23"],
        ],
      },
      code: {
        caption: "The same comparison at G = 120 for one input state |000⟩ instead of the worst case. Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3 (SciPy 1.18.1 for the exact exponential). Output: lambda = 1.9995, gates = 120; qDRIFT averaged channel, trace distance: 0.01590; first-order Trotter, trace distance: 0.03861",
        lines: [
          "import numpy as np, scipy.linalg as sla",
          "from functools import reduce",
          "P = {\"I\": np.eye(2), \"X\": np.array([[0, 1], [1, 0]]), \"Y\": np.array([[0, -1j], [1j, 0]]), \"Z\": np.diag([1, -1])}",
          "S = [\"ZZI\", \"XII\", \"IXI\", \"IZZ\", \"YIY\", \"IIX\", \"XYZ\", \"ZXY\", \"YYI\", \"IYX\", \"XZX\", \"ZIZ\"]",
          "h = 0.5 ** np.arange(12); lam = h.sum(); p = h / lam",
          "M = [reduce(np.kron, [P[c] for c in s]).astype(complex) for s in S]",
          "H = sum(w * m for w, m in zip(h, M)); t, G = 1.0, 120",
          "rot = lambda j, a: np.cos(a) * np.eye(8) - 1j * np.sin(a) * M[j]   # e^(-i a P_j)",
          "sup = lambda U: np.kron(U.conj(), U)                                # acts on vec(rho)",
          "E1 = sum(p[j] * sup(rot(j, lam * t / G)) for j in range(12))        # averaged qDRIFT gate",
          "EN = np.linalg.matrix_power(E1, G)                                  # average over 12^G circuits",
          "rho0 = np.zeros((8, 8), complex); rho0[0, 0] = 1                    # input |000>",
          "out_q = (EN @ rho0.reshape(-1, order=\"F\")).reshape(8, 8, order=\"F\")",
          "psi = sla.expm(-1j * t * H)[:, 0]; ideal = np.outer(psi, psi.conj())",
          "step = reduce(lambda A, B: B @ A, [rot(j, h[j] * t / (G // 12)) for j in range(12)])",
          "phi = np.linalg.matrix_power(step, G // 12)[:, 0]                   # first-order Trotter, 10 steps",
          "tdist = lambda A, B: 0.5 * np.abs(np.linalg.eigvalsh(A - B)).sum()",
          "print(\"lambda = %.4f, gates = %d\" % (lam, G))",
          "print(\"qDRIFT averaged channel, trace distance: %.5f\" % tdist(out_q, ideal))",
          "print(\"first-order Trotter, trace distance:     %.5f\" % tdist(np.outer(phi, phi.conj()), ideal))",
        ],
      },
      after: [
        "At t = 1, qDRIFT wins at every budget by a nearly constant factor of 2.2 to 2.5. Both errors fall as 1/G, so the factor is set by constants: at G = 2,400 the qDRIFT error is about 3.1/G and the full Trotter error about 7.0/G, the second set by the commutators between terms and by the 12 rotations each step must spend. On the single input |000⟩ the ratio is 2.43, close to the worst-case ratio. Dropping the four smallest terms helps Trotter at small budgets, where step error dominates, and hurts at large ones, where the error stalls near 0.006 because the dropped weight of 0.0073 is never simulated. Campbell’s bound is 2.5 to 3.3 times above the true qDRIFT error throughout.",
      ],
    },
    {
      heading: "Doubling the time to t = 2 reverses the order",
      body: [
        "The paper warns that qDRIFT’s t² growth always loses eventually. In this small model the turn comes almost immediately. Repeating the equal-budget comparison at t = 2 changes nothing but the time.",
      ],
      table: {
        caption: "Error at equal gate count G, 12-term model, t = 2 (computed 29 December 2026 with NumPy 2.5.3 and SciPy 1.18.1)",
        headers: ["Gates G", "qDRIFT averaged channel d◇ (lower to upper)", "First-order Trotter, all 12 terms", "First-order Trotter, 8 largest terms", "Trotter ÷ qDRIFT"],
        rows: [
          ["24", "0.3812 to 0.3903", "0.5000", "0.2948", "1.28"],
          ["48", "0.2196 to 0.2238", "0.2135", "0.1358", "0.95"],
          ["120", "0.09621 to 0.09769", "0.08098", "0.05360", "0.83"],
          ["240", "0.04964 to 0.05033", "0.04017", "0.02780", "0.80"],
          ["480", "0.02521 to 0.02555", "0.02004", "0.01594", "0.78"],
          ["1,200", "0.01018 to 0.01031", "0.008010", "0.01057", "0.78"],
          ["2,400", "0.005110 to 0.005170", "0.004010", "0.009540", "0.77"],
        ],
      },
      after: [
        "Compare the last rows of the two tables. Doubling t multiplied qDRIFT’s error at G = 2,400 by 3.98, the t² law Campbell’s bound predicts. The full Trotter error grew only by 1.38. The reason is that the averaged qDRIFT error behaves like a steady drift that accumulates step after step, while the Trotter error is coherent: the per-step error rotates along with the evolution and partly cancels with itself, so the textbook t²/r estimate overstates its growth. That cancellation depends on the model and the time window, and is exactly what rigorous worst-case bounds cannot see. It is a concrete reason why comparisons of bounds, like the paper’s Figure 2, can differ from comparisons of true errors.",
      ],
    },
    {
      heading: "Gates needed for 10⁻² and 10⁻³, and what Campbell’s truncation rule does",
      body: [
        "Turning the tables around gives the gate counts a resource estimate would quote. For qDRIFT the count is the smallest N whose upper bracket is at most ε; the lower bracket one gate earlier was already 0.00989 (or 0.00099 at the tighter target), so the true minimum is within about one percent of the listed value. Trotter step counts are exact minima. The truncated Trotter column applies Campbell’s rule literally: drop the smallest terms whose weights add up to no more than ε, which removes four terms (weight 0.00732) at ε = 10⁻² and one term (weight 0.000488) at ε = 10⁻³.",
      ],
      table: {
        caption: "Rotations needed to reach diamond distance ε on the 12-term model (computed 29 December 2026 with NumPy 2.5.3 and SciPy 1.18.1)",
        headers: ["t", "ε", "qDRIFT, true minimum", "Campbell’s rule ⌈2λ²t²/ε⌉", "First-order Trotter, 12 terms", "First-order Trotter, truncated by Campbell’s rule"],
        rows: [
          ["1", "10⁻²", "310", "800", "696 (58 steps)", "544 (8 terms, 68 steps)"],
          ["1", "10⁻³", "3,112", "7,997", "6,960 (580 steps)", "8,151 (11 terms, 741 steps)"],
          ["2", "10⁻²", "1,239", "3,199", "972 (81 steps)", "1,592 (8 terms, 199 steps)"],
          ["2", "10⁻³", "12,447", "31,985", "9,624 (802 steps)", "29,095 (11 terms, 2,645 steps)"],
        ],
      },
      after: [
        "Three readings. Campbell’s rule overshoots the true requirement by a steady factor of 2.57 to 2.58 in all four cases, the same looseness found gate by gate above. At t = 1, qDRIFT needs 2.2 times fewer rotations than full first-order Trotter at both targets; at t = 2, it needs 1.27 to 1.29 times more. And the literal truncation rule is a double-edged step for Trotter: it saves 22 percent at t = 1 and ε = 10⁻², but at t = 2 it leaves a bias of order the dropped weight times t, which sits close to the target and forces the step count up threefold. Campbell reports that truncation made no significant difference for his molecules; in a model this small it clearly can, which is a reason to check any truncation against the time actually simulated.",
      ],
    },
    {
      heading: "How small is λ compared with ΛL? Table I’s cases evaluated",
      body: [
        "Table I in the paper writes qDRIFT’s cost as O((λt)²/ε) and then evaluates it at two reference points, λ = ΛL and λ = Λ√L. Whether a real Hamiltonian is closer to the first or the second decides whether the method pays. The table below evaluates λ for three illustrative weight profiles with Λ = 1, chosen for this page: equal weights, weights 1/k for the k-th largest term, and weights 1/k². The column (λ/ΛL)² is the factor by which qDRIFT’s count falls below its own worst case; the last column is the ratio of Table I’s qDRIFT form to its deterministic first-order form, λ²/(L³Λ²), with all constants dropped, so it shows only the trend.",
      ],
      table: {
        caption: "λ for illustrative weight profiles (Λ = 1), and Table I’s scaling forms compared with constants dropped (computed 29 December 2026 with NumPy 2.5.3)",
        headers: ["Weights", "L", "λ = Σ h_k", "λ/(ΛL)", "(λ/ΛL)²", "λ²/L³ (qDRIFT form ÷ first-order Trotter form)"],
        rows: [
          ["Equal", "12", "12", "1", "1", "0.0833"],
          ["1/k", "12", "3.103", "0.2586", "0.0669", "0.00557"],
          ["1/k²", "12", "1.565", "0.1304", "0.0170", "0.00142"],
          ["Equal", "1,000", "1,000", "1", "1", "0.001"],
          ["1/k", "1,000", "7.485", "0.007485", "5.6 × 10⁻⁵", "5.6 × 10⁻⁸"],
          ["1/k²", "1,000", "1.644", "0.001644", "2.7 × 10⁻⁶", "2.7 × 10⁻⁹"],
          ["Equal", "100,000", "100,000", "1", "1", "1.0 × 10⁻⁵"],
          ["1/k", "100,000", "12.09", "1.21 × 10⁻⁴", "1.46 × 10⁻⁸", "1.46 × 10⁻¹³"],
          ["1/k²", "100,000", "1.645", "1.65 × 10⁻⁵", "2.71 × 10⁻¹⁰", "2.71 × 10⁻¹⁵"],
        ],
      },
      after: [
        "With weights falling as 1/k, λ grows only logarithmically in L, and with 1/k² it hardly grows at all, so adding terms to the tail is nearly free for qDRIFT while every deterministic sweep pays for them. Real molecular Hamiltonians are not any of these profiles, and their λ grows with the number of orbitals, which is why the paper’s molecular ratios are in the hundreds rather than the astronomical values in the last column. The table explains the direction of the effect, not its size for any molecule.",
      ],
    },
    {
      heading: "Results that confirmed, tightened or built on the paper",
      body: [
        "The table lists the follow-ups opened for this page, with what each reported. Values are the authors’ own; bound-based comparisons are marked as such.",
      ],
      table: {
        caption: "Selected follow-up work on randomized product formulas (sources opened 29 December 2026)",
        headers: ["Year", "Authors", "What changed", "Reported numbers"],
        rows: [
          ["2019", "Childs, Ostrander, Su (Quantum)", "Random ordering of a full Trotter step", "First order O(t^1.5 L^2.5/ε^0.5) randomized against O(t²L³/ε) deterministic; fitted r ≈ 300.0 n^1.806 against 4,143 n^2.066 on a random-field Heisenberg chain"],
          ["2020", "Ouyang, White, Campbell (Quantum 4, 235)", "Random sparsification of weak terms", "Claims quadratic suppression of errors against deterministic sparsification; spans qDRIFT to randomized first-order Trotter"],
          ["2021", "Chen, Huang, Kueng, Tropp (PRX Quantum)", "Accuracy of one random circuit", "N = Ω((n + log(1/δ))t²λ²/ε²) for all inputs; Ω(t²λ² log(1/δ)/ε²) for one fixed input"],
          ["2023", "Hagan, Wiebe (Quantum 7, 1181)", "Composite channel: Trotter for large terms, qDRIFT for the tail", "Diamond-distance bounds; cost below both components under stated conditions"],
          ["2023", "Nakaji, Bagherimehrab, Aspuru-Guzik (qSWIFT)", "Higher-order randomized compiler with one ancilla", "Error about ((λt)²/N)^K; over 10× fewer gates than qDRIFT at ε = 10⁻³ and about 1,000× at 10⁻⁶ (third order), from bounds"],
          ["2025", "Günther, Witteveen, Schmidhuber, Miller, Christandl, Harrow", "Partially randomized phase estimation", "More than 10× gain over fully randomized formulas for hydrogen chains at ε = 0.0016; FeMoco λ reduced from 1,863 to 405"],
          ["2025", "David, Sinayskiy, Petruccione", "Tighter qDRIFT error bounds", "Six-spin dissipative Ising model, ε = 10⁻⁶, t = 4: 2.87 × 10¹⁰ steps reduced to 2.71 × 10⁹"],
          ["2025", "Piccinelli and 14 coauthors, IBM-led (SqDRIFT)", "qDRIFT circuits as samplers for Krylov diagonalization on hardware", "ibm_boston (Heron r3); coronene on 48 qubits; 3,000 circuits with 1,024 shots each"],
        ],
      },
      after: [
        "Two of these touch the original claim directly. Chen and coauthors show that the averaged-channel guarantee does not transfer to single circuits for free: one circuit needs a gate count that grows as 1/ε² and, for all inputs at once, with the number of qubits n, and they show the n-dependence cannot be removed in general by exhibiting commuting examples that saturate it. David and coauthors report that Campbell’s constants can be lowered, in line with the factor of about 2.6 found on this page’s model. The rest keep the sampling rule and change what it is applied to.",
        "The SqDRIFT experiment is the closest thing to a hardware test, and it tests something different from the paper. It uses qDRIFT circuits to generate candidate electron configurations, then diagonalizes the Hamiltonian classically in the space they span. The circuits do not have to approximate e^(iHt) to precision ε for this to work, and the paper reports noiseless-simulation two-qubit gate counts for naphthalene that grow from 113 ± 116 at 10 excitations to 692 ± 467 at 25. The authors state that whether quantum sampling can beat classical selection methods remains open.",
      ],
    },
    {
      heading: "What the paper is often said to show, and what it shows",
      body: [
        "A short result with a memorable formula attracts loose paraphrase. These are the readings that come up most, checked against the text.",
      ],
      bullets: [
        "“qDRIFT’s cost does not depend on the size of the system.” The paper says the gate count is independent of the number of terms L and immediately notes that L is hidden in λ ≤ ΛL. For molecules λ grows with the number of orbitals.",
        "“qDRIFT is 1,000 times faster than Trotter.” The ratios compare upper bounds at t = 6,000 and ε = 10⁻³ for three molecules. The paper itself says real gate counts are far below the bounds, for both methods.",
        "“Every qDRIFT circuit has error ε.” Only the average does. The paper says a single circuit is typically nearer √ε, and later concentration results put a fixed-input circuit at N growing as 1/ε².",
        "“Heavy terms get larger angles.” Every gate has the same angle λt/N; weight sets frequency.",
        "“The paper shows qDRIFT beats all simulation methods for chemistry.” It compares only with Trotter–Suzuki formulas and says so; ancilla-based methods such as qubitization were not compared. Günther and coauthors later report that qubitization keeps better precision scaling and overall performance, at the cost of more ancilla qubits.",
        "“The speed-up is 306× to 1,591×.” Those are the abstract’s bounds; the body gives 306×, 591× and 1,006× and does not account for 1,591×.",
      ],
    },
    {
      heading: "Open questions seven years on",
      body: [
        "How to split a Hamiltonian between deterministic and random parts is still mostly heuristic. Günther and coauthors keep the largest-weight terms deterministic and choose how many numerically; the 2026 Los Alamos survey by Matsekh, Golden, Tate and Eidenbenz calls the choice a nontrivial optimization problem because the Trotter constant depends on the partition. Higher-order randomized compilers such as qSWIFT trade the 1/ε cost for ancillas and extra repetitions, and the crossover with deterministic formulas depends on parameters that differ from problem to problem.",
        "The gap between bounds and true errors is the other open front. On this page’s small model, Campbell’s bound is 2.6 times too high, and a worst-case Trotter bound of the t²/r type cannot capture the partial cancellation seen at t = 2, where the true Trotter error grew only 1.38 times when t doubled. Comparisons drawn entirely from bounds, as in the 2019 paper, settle which guarantees are better; deciding which circuits are better at chemically relevant sizes still needs either tighter analysis or large exact simulations that are not yet possible.",
      ],
    },
  ],
  refs: [
    { title: "A random compiler for fast Hamiltonian simulation (E. Campbell), abstract page", url: "https://arxiv.org/abs/1811.08017", publisher: "arXiv:1811.08017", note: "Opened 29 December 2026. Checked the title, the single author Earl Campbell, first submission on 19 November 2018 and version 2 of 25 June 2019, the DOI 10.1103/PhysRevLett.123.070503, and the abstract’s claims: gate probabilities set by term strength, circuit size set by the ℓ1 norm rather than the number of terms or largest term, and savings of 306× to 1,591× for propane, carbon dioxide and ethane at precision 10⁻³." },
    { title: "A random compiler for fast Hamiltonian simulation (E. Campbell), full text", url: "https://arxiv.org/pdf/1811.08017", publisher: "arXiv:1811.08017", note: "Opened 29 December 2026. Full text: checked the normalization ‖H_j‖ = 1 and h_j > 0, λ and Λ, the Figure 1 pseudocode with N = ⌈2λ²t²/ε⌉ and τ = tλ/N, the name quantum stochastic drift protocol, the bounds Eq. 10 to 11 and appendix B, the diamond distance with factor ½ in appendix A, Table I, the O(L²) barrier sentence, the molecules and basis sets, 591×, 306× and 1,006× at t = 6,000, the crossover at t ≈ 10⁷ to 10⁸, the truncation rule in the Figure 2 caption, Eq. E14 with 27π²/2 ≈ 133, the 1,406×, 304× and 789× phase-estimation savings, the √ε remark on single circuits, the University of Sheffield affiliation and EPSRC grant EP/M024261/1." },
    { title: "Random compiler for fast Hamiltonian simulation: publication record", url: "https://eprints.whiterose.ac.uk/150026", publisher: "White Rose Research Online (University of Sheffield repository)", note: "Opened 29 December 2026. Checked the journal record: Physical Review Letters volume 123, issue 7, published 14 August 2019, DOI 10.1103/physrevlett.123.070503, and the Sheffield Department of Physics and Astronomy affiliation." },
    { title: "Faster quantum simulation by randomization (A. M. Childs, A. Ostrander, Y. Su)", url: "https://arxiv.org/pdf/1805.08385", publisher: "arXiv:1805.08385; Quantum (2019)", note: "Opened 29 December 2026. Full text: checked forward-or-reverse randomization at first order and random permutations at higher order, the gate counts O(t²L³/ε) deterministic and O(t^1.5 L^2.5/ε^0.5) randomized at first order, the random-field Heisenberg test with t = n and ε = 10⁻³, and the fitted first-order step counts 300.0 n^1.806 and 4,143 n^2.066. The abstract page, opened the same day, gave the DOI 10.22331/q-2019-09-02-182 and version 2 of 28 August 2019." },
    { title: "Concentration for random product formulas (C.-F. Chen, H.-Y. Huang, R. Kueng, J. A. Tropp)", url: "https://arxiv.org/pdf/2008.11751", publisher: "arXiv:2008.11751; PRX Quantum", note: "Opened 29 December 2026. Full text: checked Theorem 1 (N ≥ Ω((n + log(1/δ))t²λ²/ε²) for all inputs), Theorem 2 (N ≥ Ω(t²λ² log(1/δ)/ε²) for a fixed input), the expected-error corollaries, the comparison with the averaged channel’s O(t²λ²/N), the Heisenberg-chain numerics with λ = 3 and t = 2, and the commuting examples showing the n-dependence is tight. The abstract page gave the DOI 10.1103/PRXQuantum.2.040305 and first submission on 26 August 2020." },
    { title: "Compilation by stochastic Hamiltonian sparsification (Y. Ouyang, D. R. White, E. T. Campbell)", url: "https://quantum-journal.org/papers/q-2020-02-27-235/", publisher: "Quantum 4, 235 (2020)", note: "Opened 29 December 2026. Journal page: checked the authors and Sheffield and Riverlane affiliations, publication on 27 February 2020, the DOI, random dropping of weaker terms, the claimed quadratic suppression of errors against deterministic sparsification, and the interpolation between qDRIFT and randomized first-order Trotter with the claim of beating both at intermediate gate budgets." },
    { title: "Composite Quantum Simulations (M. Hagan, N. Wiebe)", url: "https://quantum-journal.org/papers/q-2023-11-14-1181/", publisher: "Quantum 7, 1181 (2023)", note: "Opened 29 December 2026. Journal page: checked the citation, publication on 14 November 2023, the DOI 10.22331/q-2023-11-14-1181, and the abstract’s claims: large terms to a high-order Trotter–Suzuki formula and small numerous terms to QDrift, diamond-distance bounds, and cost bounded by the components under stated conditions." },
    { title: "qSWIFT: High-order randomized compiler for Hamiltonian simulation (K. Nakaji, M. Bagherimehrab, A. Aspuru-Guzik)", url: "https://arxiv.org/pdf/2302.14811", publisher: "arXiv:2302.14811", note: "Opened 29 December 2026. Full text: checked the single ancilla, the error scaling ((λt)²/N)^K and gate count O((λt)²/ε^(1/K)), that the channel is not completely positive and trace preserving, the bound-based reductions of over 10× at ε = 0.001 and about 1,000× at 10⁻⁶ (third order), and the 184-term hydrogen test on eight system qubits plus one ancilla." },
    { title: "Phase estimation with partially randomized time evolution (J. Günther, F. Witteveen, A. Schmidhuber, M. Miller, M. Christandl, A. W. Harrow)", url: "https://arxiv.org/pdf/2503.05647", publisher: "arXiv:2503.05647", note: "Opened 29 December 2026. Full text: checked the split into deterministic largest-weight terms and a randomized remainder, the hydrogen-chain scalings O(N^2.5 ε⁻²) and O(N² ε^(−1.7)), the more-than-tenfold gain over fully randomized formulas at ε = 0.0016, the statement that qubitization has better precision scaling and overall performance with more ancillas, and the FeMoco figures (λ from 1,863 to 405, 4,741 circuits, at most 6.4 × 10⁸ rotations each)." },
    { title: "Tighter Error Bounds for the qDRIFT Algorithm (I. J. David, I. Sinayskiy, F. Petruccione)", url: "https://arxiv.org/pdf/2506.17199", publisher: "arXiv:2506.17199", note: "Opened 29 December 2026. Full text: checked the new diamond-norm bound in Theorem 1 and its Hamiltonian corollary, the six-spin dissipative transverse-field Ising example (ε = 10⁻⁶, t = 4, 2.87 × 10¹⁰ steps reduced to 2.71 × 10⁹), and the claim of up to two orders of magnitude for propane and ethane at ε = 10⁻³. The paper is dated 3 September 2025." },
    { title: "Quantum chemistry with provable convergence via randomized sample-based Krylov quantum diagonalization (S. Piccinelli et al.)", url: "https://arxiv.org/html/2508.02578", publisher: "arXiv:2508.02578", note: "Opened 29 December 2026. HTML full text: checked the 15 authors with IBM Quantum, EPFL, ETH Zürich and others, the SqDRIFT construction from qDRIFT circuits, ibm_boston (Heron r3), naphthalene (10 electrons in 10 orbitals) and coronene (48 qubits), 3,000 hardware circuits with 1,024 shots, the naphthalene two-qubit counts 113 ± 116, 246 ± 217 and 692 ± 467, and the authors’ statement that advantage over classical selection methods is open." },
    { title: "Product Formulas for Hamiltonian Simulation: A Survey of Optimization Techniques (A. Matsekh, J. Golden, R. Tate, S. Eidenbenz)", url: "https://arxiv.org/pdf/2611.41812", publisher: "arXiv:2611.41812 (Los Alamos National Laboratory)", note: "Opened 29 December 2026. Full text: checked the survey’s account of qDRIFT (sampling rule, 2λ²t²/N, L hidden in λ ≤ ΛL), the statement that ungrouped Pauli decompositions of molecules give L growing as the fourth power of the number of orbitals, its summary of qSWIFT and partially randomized methods, and its open problems on single realizations and partitioning." },
  ],
};
