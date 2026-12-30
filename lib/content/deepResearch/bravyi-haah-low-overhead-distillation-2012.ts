import type { DeepProfile } from "../deepTypes";

export const bravyiHaahLowOverheadDistillation2012Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "The claim in plain words, and the three assumptions under every number",
      body: [
        "The paper makes one structural claim and one quantitative claim. The structural claim is Lemma 2: if a binary matrix is triorthogonal, then the CSS code it defines has a transversal T gate on all of its logical qubits, so applying a T gate to every physical qubit prepares k encoded magic states at once, up to a known Clifford correction. The quantitative claim is about one family of such matrices, G(k), whose codes have parameters [[3k + 8, k, 2]]. Chaining rounds of these codes gives a cost of O(log^γ(1/ε)) raw states per output with γ = log₂((3k + 8)/k), which tends to log₂3 ≈ 1.585 as k grows.",
        "Three assumptions sit under every number in the paper, and each one matters when the results are reused.",
      ],
      bullets: [
        "Clifford gates and Pauli measurements are perfect. Only the magic states are noisy. The authors say this is a fair approximation when the cost exponent β of reliable Clifford operations is smaller than γ. They point out that β = 3 in the 3D cluster-state scheme of Raussendorf and co-authors, larger than every γ in the paper, so there the overall cost follows β, and they suggest using cheaper, noisier Clifford operations in the early rounds.",
        "Each raw state is twirled, so its noise becomes a Z error with probability p and nothing else. A noisy T gate applied with such a state is then a perfect T followed by a random Z.",
        "Any nonzero syndrome causes the whole batch of k outputs to be thrown away. The cost C counts raw states per accepted output, so discards are included, and C multiplies from round to round.",
      ],
      after: [
        "With these assumptions the analysis is purely classical bookkeeping over binary vectors: which patterns of Z errors pass the checks, and which of those flip an output. The next three sections do that bookkeeping by hand for two codes from the paper.",
      ],
    },
    {
      heading: "Why triorthogonality gives a transversal T: the [[20, 4, 2]] code as mod-8 arithmetic",
      body: [
        "This page uses the k = 4 member of the family, which turns 20 inputs into 4 outputs. The matrix has 7 rows and 20 columns. Each of the four output rows has 1s in columns 5 to 8 and in a private block of three columns (9–11, 12–14, 15–17, 18–20). The three check rows carry the pattern 0101, 0011, 1111 twice in columns 1 to 8, and the patterns 101, 011, 000 in every private block. Python confirms that all 21 pairs and 35 triples of rows overlap evenly, and that the check rows’ weight enumerator is 1 + x⁸ + 6x¹², the formula 1 + x⁸ + 6x^(4+2k) the paper prints for G(k). The same layout passes the tests for k = 2, 6, 10, 24 and 40.",
        "Here is the argument of Lemma 2 on this code. The state |G⟩ is an equal superposition of all 2⁷ = 128 binary strings x = c₁g₁ + … + c₇g₇ (sums mod 2) built from the rows gᵢ. A T gate on a qubit multiplies |1⟩ by ω = e^(iπ/4), so T on all 20 qubits multiplies |x⟩ by ω^|x|, where |x| is the number of 1s. Only |x| mod 8 matters. Inclusion–exclusion gives |x| = Σcᵢ|gᵢ| − 2Σcᵢcⱼ|gᵢ∧gⱼ| + 4Σcᵢcⱼcₗ|gᵢ∧gⱼ∧gₗ| − 8(…), where gᵢ∧gⱼ is the overlap. Because every triple overlap is even, the third term is a multiple of 8 and vanishes; every later term has a factor 8 too. Because every pair overlap is even, the second term is 4 times an integer, so it contributes only a sign, (−1) raised to cᵢcⱼ|gᵢ∧gⱼ|/2. What is left is a single-row factor ω^(cᵢ|gᵢ|) for each row and a sign for each pair whose overlap is 2 mod 4. I checked the identity on all 128 combinations; it holds every time.",
      ],
      table: {
        caption: "Mod-8 bookkeeping for the 20-qubit matrix used on this page. Weights and overlaps computed for this page with Python 3.13 and NumPy 2.5.3 on 30 December 2026.",
        headers: ["Rows", "Weight or overlap", "Value mod 8 (or mod 4 for pairs)", "Phase it produces", "Meaning"],
        rows: [
          ["Each output row", "7", "7", "ω⁷ = ω⁻¹ per output", "A logical T† on each of the 4 outputs"],
          ["Check rows 1 and 2", "12", "4", "ω⁴ = −1", "A Z-type sign on the check coefficient, a Clifford fix"],
          ["Check row 3", "8", "0", "1", "Nothing"],
          ["Check rows 1 and 2, pair", "6", "2", "−1 when both present", "A controlled-Z between check coefficients"],
          ["Every other pair", "4", "0", "1", "Nothing"],
        ],
      },
      after: [
        "So T on all 20 qubits acts as T† on all four logical qubits, followed by a fix that depends only on the check coefficients: a Z on two of them and a controlled-Z between them. These are Clifford gates, which is the paper’s statement that the correction U uses only controlled-Z and S gates (here only S² = Z is needed). Running T† on every qubit instead gives logical T. For the smaller 14-to-2 member the check rows have weight 8 and overlap 4, so no fix is needed at all, and the 49-qubit code of Appendix B needs none because its check space is triply even. Triorthogonality is therefore exactly what stops a transversal T from producing a non-Clifford mess on the code space.",
        "A note on overlaps in the table: in this matrix every pair of output rows shares columns 5 to 8 (overlap 4), each output row shares 4 columns with each of the first two check rows and 4 with the third, and the third check row overlaps the others in 4 columns. Only the first two check rows overlap in 2 + k = 6 columns, which is 2 mod 4. That is why the controlled-Z appears for k = 4, and the same count shows it appears whenever k is 0 mod 4.",
      ],
    },
    {
      heading: "Where the 3k + 1 comes from: counting the 22 silent error pairs of 20-to-4",
      body: [
        "The code has distance 2, so single Z errors are always caught and some pairs are not. A pair of Z errors on columns i and j passes all three checks exactly when the two columns have the same 3-bit check pattern; it then flips every output whose row differs between the two columns. Counting such pairs gives the leading error coefficient directly.",
        "In columns 1 to 4 the check patterns are (0,0,1), (1,0,1), (0,1,1) and (1,1,1), and columns 5 to 8 repeat them in the same order. Outputs are 0 in columns 1 to 4 and 1 in columns 5 to 8, so the four pairs (1,5), (2,6), (3,7) and (4,8) are silent and flip all four outputs at once. In the private blocks the patterns are (1,0,0), (0,1,0) and (1,1,0), and each appears once in each of the four blocks. Two errors on the same pattern in different blocks a and b are silent and flip outputs a and b. There are 3 patterns times 6 block pairs, which is 18 such pairs. In total 22 silent pairs; none flips exactly one output.",
        "Each output is flipped by the 4 pairs of the first kind and by 3 × 3 = 9 pairs of the second kind, which is 13 = 3k + 1. That is the paper’s coefficient in (1 + 3k)p². The same counting gives 4 + 3·k(k − 1)/2 silent pairs for general even k.",
      ],
      table: {
        caption: "Silent (undetected) weight-2 Z-error pairs for members of the family, counted by exhaustive search over all column pairs for this page on 30 December 2026. Per-output counts equal 3k + 1, the paper’s leading coefficient.",
        headers: ["k", "Code", "Silent pairs flipping a given output", "Silent pairs in total", "Silent pairs flipping every output"],
        rows: [
          ["2", "[[14, 2, 2]]", "7", "7", "7"],
          ["4", "[[20, 4, 2]]", "13", "22", "4"],
          ["6", "[[26, 6, 2]]", "19", "49", "4"],
          ["10", "[[38, 10, 2]]", "31", "139", "4"],
          ["40", "[[128, 40, 2]]", "121", "2,344", "4"],
        ],
      },
      code: {
        caption: "Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3. Builds the 20-qubit matrix, tests triorthogonality and counts silent weight-2 errors by how many outputs they flip.",
        lines: [
          "import itertools",
          "import numpy as np",
          "k = 4; n = 3*k + 8",
          "G = np.zeros((k + 3, n), dtype=int)",
          "for a in range(k):",
          "    G[a, 4:8] = 1; G[a, 8+3*a:11+3*a] = 1",
          "S1 = [[0,1,0,1], [0,0,1,1], [1,1,1,1]]; S2 = [[1,0,1], [0,1,1], [0,0,0]]",
          "for r in range(3):",
          "    G[k+r, 0:8] = S1[r] + S1[r]",
          "    for a in range(k): G[k+r, 8+3*a:11+3*a] = S2[r]",
          "rows = range(k + 3)",
          "print(all((G[i] @ G[j]) % 2 == 0 for i, j in itertools.combinations(rows, 2)),",
          "      all((G[i]*G[j]*G[l]).sum() % 2 == 0",
          "          for i, j, l in itertools.combinations(rows, 3)))",
          "counts = np.zeros(k + 1, dtype=int)",
          "for i, j in itertools.combinations(range(n), 2):",
          "    e = np.zeros(n, dtype=int); e[i] = e[j] = 1",
          "    if ((G[k:] @ e) % 2 == 0).all():",
          "        counts[((G[:k] @ e) % 2).sum()] += 1",
          "print({f: int(c) for f, c in enumerate(counts)}, int(counts[1:].sum()))",
          "# output: True True",
          "# output: {0: 0, 1: 0, 2: 18, 3: 0, 4: 4} 22",
        ],
      },
      after: [
        "The total of 22 is the number Litinski gives in the 2019 paper, where the 20-to-4 protocol has output error 22p² for the whole batch, or 5.5p² per state. Summing over all 2²⁰ = 1,048,576 error patterns for this page, the exact chance that an accepted batch has at least one wrong output at p = 10⁻⁴ is 2.2020 × 10⁻⁷, or 5.505 × 10⁻⁸ per state, which is the value Litinski quotes. At p = 10⁻³ the per-state figure is 5.551 × 10⁻⁶ and the acceptance is 0.9802.",
        "The table also shows why outputs of one batch are strongly correlated. Every silent pair flips at least two outputs, so a batch rarely contains exactly one bad state. A per-output error of 13p² and a batch error of 22p² are both correct; they answer different questions.",
      ],
    },
    {
      heading: "The 49-qubit code: from a printed weight enumerator to 1411p⁵",
      body: [
        "Appendix B prints the weight enumerator of the 13 check rows of the [[49, 1, 5]] code: W₀(x) = 1 + 32x⁸ + 442x¹⁶ + 6696x²⁴ + 1021x³². The coefficients add to 8192 = 2¹³, as they must for 13 independent rows. The logical row is the all-ones vector, so adding it to a check combination of weight w gives weight 49 − w, and the second enumerator is W₁(x) = x⁴⁹ + 32x⁴¹ + 442x³³ + 6696x²⁵ + 1021x¹⁷.",
        "Section V of the paper gives the acceptance probability as W₀(1 − 2p)/8192 and the output error as q = [W₀(1 − 2p) − W₁(1 − 2p)] / [2W₀(1 − 2p)]. Expanding these polynomials with exact integer arithmetic for this page, the numerator has no terms below p⁵, and its p⁵ coefficient is 23,117,824. Dividing by 2 × 8192 = 16,384 gives exactly 1411, the paper’s leading coefficient. Solving q(p) = p numerically gives 0.1366, the paper’s threshold. Neither number needed the 13 × 49 matrix itself, only the enumerator the paper prints.",
      ],
      table: {
        caption: "One 49-to-1 round compared with routines from the paper’s Table I, all from raw error p with perfect Cliffords. 49-to-1 values computed for this page from the Appendix B enumerator (30 December 2026); 15-to-1 and 15-40 values are the paper’s Table I entries, which this page’s script also reproduces.",
        headers: ["Routine", "Input error", "Output error per state", "Acceptance", "Raw states per output"],
        rows: [
          ["49-to-1, one round", "10⁻²", "1.49 × 10⁻⁷", "0.611", "80.2"],
          ["15-to-1, one round", "10⁻²", "3.6 × 10⁻⁵ (−log₁₀ = 4.443)", "0.860", "17.44"],
          ["15-to-1 then 128-to-40", "10⁻²", "1.58 × 10⁻⁷ (−log₁₀ = 6.802)", "not listed", "56.07"],
          ["49-to-1, one round", "10⁻³", "1.42 × 10⁻¹²", "0.952", "51.5"],
        ],
      },
      after: [
        "At 1% input the 49-to-1 round and the two-round 15-to-1 then 128-to-40 chain reach almost the same output error, but the chain uses 30% fewer raw states. The big code also throws away 39% of its batches at that input error, because any of its 49 inputs can trigger a discard. This explains a line in the paper that is easy to skip: the 49-to-1 protocol “found no place” in the best combinations, even though its distance of 5 is the highest of any code in the paper. Its exponent, log 49/log 5 ≈ 2.42, is also barely better than the 2.46 of 15-to-1.",
      ],
    },
    {
      heading: "Reading Table I as a ratio, not a single headline",
      body: [
        "The abstract’s two-fold reduction refers to one row. Table I actually lists 28 targets, from 10⁻³ to 10⁻³⁰, each with the cheapest chain of up to five rounds found by the authors’ numerical search and the cost C_MEK of the best chain using only the 15-to-1 and 10-to-2 routines. Dividing the two columns shows how the saving moves around.",
      ],
      table: {
        caption: "Selected rows of Bravyi and Haah (2012), Table I (raw error 0.01, perfect Cliffords). C and C_MEK are the paper’s values in raw states per output; the ratio is computed for this page. In a chain, 15 is the 15-to-1 routine, 5 the 10-to-2 routine and an even number k one round of G(k).",
        headers: ["Target error", "Cheapest chain", "C (this paper)", "C_MEK (older routines only)", "Ratio C_MEK / C"],
        rows: [
          ["10⁻⁶", "15-40", "56.07", "83.99", "1.50"],
          ["10⁻¹⁰", "15-40-40", "179.4", "261.7", "1.46"],
          ["10⁻¹²", "15-24-36", "187.9", "418.0", "2.22"],
          ["10⁻¹⁵", "5-5-18-28", "315.5", "696.7", "2.21"],
          ["10⁻²⁰", "15-40-40-40", "574.1", "1260", "2.19"],
          ["10⁻²³", "15-14-30-40", "652.3", "2090", "3.20"],
          ["10⁻²⁵", "15-6-16-36", "853.1", "2090", "2.45"],
          ["10⁻³⁰", "5-5-8-14-30", "1301", "3483", "2.68"],
        ],
      },
      after: [
        "Three things stand out. First, the ratio jumps around between 1.46 and 3.20 because both columns are step functions: a chain often overshoots its target (15-40-40 reaches 3.0 × 10⁻¹², well past 10⁻¹⁰), so C_MEK stays at 2090 from 10⁻²³ to 10⁻²⁶ while C climbs. Second, every chain for targets of 10⁻⁶ and below begins with a 15-to-1 round or two 10-to-2 rounds, never with a triorthogonal round, because the large codes need clean inputs. Third, the largest code in the table has k = 40, so the effective exponent in practice is about 1.68, not 1.585.",
        "For comparison, Jones’s multilevel paper, posted a month later, reports a fitted average of about 14 log₁₀(1/ε) − 40 input states for outputs between 10⁻⁵ and 10⁻⁴⁰ from the same 1% start. At 10⁻¹² that formula gives 128 and at 10⁻³⁰ it gives 380, against 187.9 and 1301 here. Jones’s figure is a fit reported in that paper, stated for Hadamard-type magic states, so this is a rough comparison of raw-state counts and says nothing about factory size.",
      ],
    },
    {
      heading: "How slowly the family approaches log₂3",
      body: [
        "The exponent γ = log₂((3k + 8)/k) = log₂(3 + 8/k) falls with k, but slowly, because the 8 extra qubits shrink only as 1/k. At the same time the threshold estimate 1/(3k + 1) shrinks, so large members need cleaner inputs. The table puts both trends side by side.",
      ],
      table: {
        caption: "Members of the [[3k + 8, k, 2]] family. γ and the threshold estimate 1/(3k + 1) follow the paper’s formulas; values and the smallest k for each closeness level computed for this page on 30 December 2026.",
        headers: ["k", "Inputs 3k + 8", "Rate k/(3k + 8)", "γ = log₂(3 + 8/k)", "Threshold estimate 1/(3k + 1)"],
        rows: [
          ["2", "14", "0.143", "2.807", "0.143"],
          ["4", "20", "0.200", "2.322 (equal to 10-to-2)", "0.077"],
          ["6", "26", "0.231", "2.115", "0.053"],
          ["10", "38", "0.263", "1.926", "0.032"],
          ["38 (first within 0.1 of log₂3)", "122", "0.311", "1.683", "0.0087"],
          ["40 (largest in Table I)", "128", "0.313", "1.678", "0.0083"],
          ["76 (first within 0.05)", "236", "0.322", "1.635", "0.0044"],
          ["384 (first within 0.01)", "1160", "0.331", "1.595", "0.00087"],
        ],
      },
      after: [
        "The 20-to-4 code has exactly the exponent of the 10-to-2 routine, log₂5, because both turn five inputs into one output on average and both square the error. The family needs k = 6 to beat 10-to-2 and k = 10 to get below 2. Getting within 0.01 of log₂3 takes a 1160-qubit code whose inputs must already be below 0.1% error. The limit log₂3 is a correct statement about the family, but no protocol in the paper runs near it.",
        "The family is also only one choice. The paper’s general formula γ = log(n/k)/log d allows higher-distance triorthogonal codes, and that is the direction later work took. The constant-overhead construction of Wills, Hsieh and Yamasaki, for example, uses codes whose rate and relative distance both stay fixed as the codes grow.",
      ],
    },
    {
      heading: "After 2012: the exponent race and the factories actually designed",
      body: [
        "The paper’s conjecture that γ cannot go below 1 set off a sequence of results. The table lists the ones opened for this page, with the claim each makes in its own abstract or full text.",
      ],
      table: {
        caption: "Overhead exponents and related claims for distilling T-type magic states. Values as reported by each source; the 15-to-1 and 10-to-2 exponents are as quoted by Bravyi and Haah.",
        headers: ["Year", "Authors", "Result", "Source"],
        rows: [
          ["2004 (published 2005)", "Bravyi, Kitaev", "15-to-1 routine, γ = log₃15 ≈ 2.46", "arXiv quant-ph/0403025"],
          ["2012", "Meier, Eastin, Knill", "10-to-2 routine with a four-qubit code, γ = log₂5 ≈ 2.32", "arXiv 1204.4221"],
          ["2012", "Bravyi, Haah", "[[3k + 8, k, 2]] family, γ → log₂3 ≈ 1.585; conjecture γ ≥ 1", "arXiv 1209.2426"],
          ["2012", "Jones", "Multilevel distillation, input count approaching 2^r + 1 for error ε^(2^r)", "arXiv 1210.3388"],
          ["2017", "Haah, Hastings, Poulin, Wecker", "Inputs per output tending to the suppression order d; constant space overhead", "arXiv 1703.07847"],
          ["2017", "Hastings, Haah", "γ < 0.678, conjecture disproved; smallest such code about 2⁵⁸ qubits", "arXiv 1709.03543"],
          ["2018", "Krishna, Tillich", "γ arbitrarily close to 0 for qudits", "arXiv 1811.08461"],
          ["2024", "Wills, Hsieh, Yamasaki", "γ = 0 for qubits, using 2¹⁰-dimensional qudits made of 10 qubits", "arXiv 2408.07764"],
        ],
      },
      after: [
        "On the engineering side, the review by Campbell, Terhal and Vuillot gives the space-time cost of one T gate in a distance-d surface code as C_T·d³ with C_T ≈ 160 to 310 when Bravyi–Haah codes are used, and says these codes have about three times lower space-time cost than the 15-qubit code. Its table of exponents lists 2.464 for [[15, 1, 3]] and 1.585 for the [[3k + 8, k, 2]] family. Litinski’s 2019 factories put the 20-to-4 code at the second level: at physical error 10⁻⁴ the (15-to-1)⁴ × (20-to-4) design reaches 2.4 × 10⁻¹⁵ with 16,400 qubits and 90.3 code cycles, according to Table 1 of that paper.",
        "Hardware has not yet run a triorthogonal code. The closest experiment opened for this page is the neutral-atom demonstration by Sales Rodriguez and 72 co-authors, posted in December 2024, which used the 5-to-1 routine on color-code logical qubits. With full postselection the authors report logical magic-state fidelity rising from 95.1% to 99.4% at distance 3, and from an injected 92.5% to 98.6% at distance 5.",
        "Meanwhile Gidney, Shutty and Jones (2024) proposed magic state cultivation, which grows one T state inside a surface-code patch. In their simulations it reaches logical error as low as 2 × 10⁻⁹ at 10⁻³ circuit noise and 4 × 10⁻¹¹ at 5 × 10⁻⁴. If such numbers hold on hardware, many algorithms would need no distillation round at all, and the question this paper answered, how to make distillation cheap, would matter mainly for the very lowest error targets.",
      ],
    },
    {
      heading: "What the paper is often misquoted as saying",
      body: [
        "Short descriptions of this paper tend to compress it into a single number. These are the most common slips, with what the paper actually says.",
      ],
      bullets: [
        "“Bravyi and Haah give protocols with γ ≈ 1.6.” The value log₂3 ≈ 1.585 is the limit of an infinite family. The protocols actually used in the paper’s table have γ of at least 1.68.",
        "“Triorthogonal codes halve the size of a magic state factory.” The two-fold figure is a ratio of raw-state counts at 10⁻¹² with 1% inputs and perfect Clifford gates. The saving in qubits and time depends on how the Clifford operations are built, which the paper does not model.",
        "“The paper proved that γ ≥ 1.” It conjectured this for all protocols and argued it only for chains of triorthogonal codes. Hastings and Haah disproved the general conjecture five years later.",
        "“The k outputs of a batch are independent.” Every silent two-error pattern of the 20-to-4 code flips at least two outputs, so outputs of one batch tend to fail together.",
        "“The 49-qubit code is the paper’s best protocol.” It has the highest distance but did not appear in any optimal chain, because at 1% input it costs more raw states than two cheaper rounds.",
        "“The 20-to-4 factory comes from this paper.” The code does; the factory layouts with qubit and cycle counts come from later work such as Litinski’s.",
      ],
    },
    {
      heading: "Questions the paper left open, and where they stand",
      body: [
        "Some of the paper’s open threads are settled. The lower bound on γ is gone, and the question of whether constant overhead is possible for qubits has a positive answer from Wills, Hsieh and Yamasaki. But their codes, like Hastings and Haah’s, are very large, and none of the opened sources shows them beating small codes at the error targets of current resource estimates.",
        "Other threads are still open. The paper counts raw states with perfect Clifford gates; how much of the advantage survives once every check is a noisy lattice-surgery operation depends on the architecture, which is why later work reports results in qubits and code cycles instead. Correlated failures inside a batch are handled differently by different factory designs. And the arrival of cultivation reopens the basic question of how often distillation is needed at all. A reader comparing distillation schemes today should ask of any claim which error model, which target error and which unit of cost it uses, because the answers in this paper change with all three.",
      ],
    },
  ],
  refs: [
    {
      title: "Magic state distillation with low overhead (arXiv:1209.2426)",
      url: "https://arxiv.org/abs/1209.2426",
      publisher: "arXiv (Physical Review A 86, 052329)",
      note: "Opened 30 December 2026. Checked title, authors Bravyi and Haah, submission on 11 September 2012 (one version), DOI 10.1103/PhysRevA.86.052329 and the abstract. Also opened the full text at arxiv.org/pdf/1209.2426 the same day and checked the affiliations, the triorthogonal matrix definition, Lemmas 2 and 3, the [[3k + 8, k, 2]] family with its weight enumerators, P_s and (1 + 3k)p², the cost definition and exponent formula, all rows of Table I, the 49-to-1 code of Appendix B (enumerator, 1411p⁵, threshold 0.1366), the γ ≥ 1 conjecture and the β < γ remark.",
    },
    {
      title: "Universal Quantum Computation with ideal Clifford gates and noisy ancillas (arXiv:quant-ph/0403025)",
      url: "https://www.arxiv.org/abs/quant-ph/0403025",
      publisher: "arXiv (Physical Review A 71, 022316)",
      note: "Opened 30 December 2026. Checked authors Bravyi and Kitaev, submission on 3 March 2004 and revision on 16 December 2004, journal reference Phys. Rev. A 71, 022316 (2005), and the abstract on purifying noisy ancillas along magic directions with Clifford operations.",
    },
    {
      title: "Magic-state distillation with the four-qubit code (arXiv:1204.4221)",
      url: "https://www.arxiv.org/abs/1204.4221",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked authors Meier, Eastin and Knill, submission on 18 April 2012, and the abstract: a four-qubit error-detecting code turning ten inputs into two outputs, combinable with the 15-to-1 routine.",
    },
    {
      title: "Multilevel distillation of magic states for quantum computing (arXiv:1210.3388)",
      url: "https://arxiv.org/abs/arXiv:1210.3388",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked submitter Cody Jones, submission on 11 October 2012 and revision on 27 March 2013, and the abstract: input count approaching 2^r + 1 for output infidelity of order ε^(2^r), near the bound conjectured in Phys. Rev. A 86, 052329, and the fitted count of about 14 log₁₀(1/ε_out) − 40 from 1% input.",
    },
    {
      title: "Magic State Distillation with Low Space Overhead and Optimal Asymptotic Input Count (arXiv:1703.07847)",
      url: "https://ar5iv.arxiv.org/html/1703.07847",
      publisher: "arXiv via ar5iv (Microsoft Research and Université de Sherbrooke)",
      note: "Opened 30 December 2026. Checked authors Haah, Hastings, Poulin and Wecker, the claim that noisy T gates per output converge to the suppression order d for long codes, asymptotically constant space overhead, and the 34-qubit example giving 15 outputs with fifth-order suppression at 29 noisy T gates per output.",
    },
    {
      title: "Distillation with sublogarithmic overhead (arXiv:1709.03543)",
      url: "https://www.arxiv.org/abs/1709.03543",
      publisher: "arXiv (Physical Review Letters 120, 050504)",
      note: "Opened 30 December 2026. Checked authors Hastings and Haah, submission on 11 September 2017, journal reference Phys. Rev. Lett. 120, 050504 (2018), and the abstract: γ below 0.678, the statement that the earlier conjecture is false, and about 2⁵⁸ qubits for the smallest code with γ below 1.",
    },
    {
      title: "Towards low overhead magic state distillation (arXiv:1811.08461)",
      url: "https://arxiv.org/abs/1811.08461v1",
      publisher: "arXiv (DOI 10.1103/PhysRevLett.123.070507)",
      note: "Opened 30 December 2026. Checked authors Krishna and Tillich, submission on 20 November 2018, the DOI, and the abstract: it credits the log^γ scaling to Bravyi and Haah, quotes γ ≈ 0.6779 from Hastings and Haah, and shows γ arbitrarily close to 0 for qudit routines.",
    },
    {
      title: "Constant-Overhead Magic State Distillation (arXiv:2408.07764)",
      url: "https://arxiv.org/abs/2408.07764v1",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked authors Wills, Hsieh and Yamasaki, submission on 14 August 2024, and the abstract: γ = 0 for qubits using asymptotically good algebraic geometry codes on 2¹⁰-dimensional qudits represented by 10 qubits, improving on γ ≈ 0.678.",
    },
    {
      title: "Magic State Distillation: Not as Costly as You Think (arXiv:1905.06903)",
      url: "https://www.arxiv.org/pdf/1905.06903",
      publisher: "arXiv (accepted in Quantum, 2019)",
      note: "Opened 30 December 2026. Read the full text PDF and checked that the 20-to-4 protocol is attributed to Bravyi and Haah and described as one member of the (3k + 8)-to-k family, its output error of 22p² (5.505 × 10⁻⁸ per state at p = 10⁻⁴), and the Table 1 rows for the (15-to-1)⁴ × (20-to-4) factories, including 2.4 × 10⁻¹⁵ with 16,400 qubits and 90.3 cycles.",
    },
    {
      title: "Roads towards fault-tolerant universal quantum computation (arXiv:1612.07330)",
      url: "https://ar5iv.arxiv.org/html/1612.07330",
      publisher: "arXiv via ar5iv",
      note: "Opened 30 December 2026. Checked authors Campbell, Terhal and Vuillot, the space-time cost C_T·d³ with C_T ≈ 160–310 for a T gate using Bravyi–Haah codes, the statement of three times lower space-time cost than [[15, 1, 3]], and the exponent table listing 2.464 and 1.585.",
    },
    {
      title: "Experimental Demonstration of Logical Magic State Distillation (arXiv:2412.15165)",
      url: "https://arxiv.org/abs/2412.15165",
      publisher: "arXiv (DOI 10.1038/s41586-025-09367-3)",
      note: "Opened 30 December 2026. Checked the 73-author list led by Sales Rodriguez, Robinson and Jepsen, submission on 19 December 2024, the DOI, and the abstract (neutral atoms, d = 3 and d = 5 color codes). Also opened the HTML version and checked the 5-to-1 protocol and the fidelities 95.1% to 99.4% (d = 3) and 92.5% to 98.6% (d = 5) with postselection.",
    },
    {
      title: "Magic state cultivation: growing T states as cheap as CNOT gates (arXiv:2409.17595)",
      url: "https://arxiv.org/abs/2409.17595",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked authors Gidney, Shutty and Jones, submission on 26 September 2024, and the abstract’s simulated logical error rates of 2 × 10⁻⁹ at 10⁻³ noise and 4 × 10⁻¹¹ at 5 × 10⁻⁴, and its statement that further distillation may never be needed in practice.",
    },
  ],
};
