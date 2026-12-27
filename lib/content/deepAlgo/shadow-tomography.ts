import type { DeepProfile } from "../deepTypes";

export const shadowTomography: DeepProfile = {
  checkedOn: "December 27, 2026",
  sections: [
    {
      heading: "Aaronson’s Theorem 2, term by term",
      body: [
        "Aaronson’s Problem 1 fixes an unknown D-dimensional mixed state ρ and known two-outcome measurements E₁, …, E_M. The output must satisfy |b_i − Tr(E_iρ)| ≤ ε for every i simultaneously, with probability at least 1 − δ, and the procedure may apply any measurement to ρ^⊗k. The cost being minimised is k, the number of copies. Theorem 2 of the arXiv version (13 November 2018) gives k = Õ(log(1/δ) · log⁴M · log D / ε⁴) with a fully explicit procedure, the tilde hiding factors polynomial in log log M, log log D and log(1/ε).",
        "The exponents come from multiplying two counts. The number of rounds is set by how many times a learner can be caught out by more than ε: the online learner of Aaronson, Chen, Hazan, Kale and Nayak has a mistake bound of O(n/ε²) for n qubits, which is O(log D/ε²). The copies per round are set by gentle search, Aaronson’s Lemma 15, which finds a measurement where the current hypothesis is wrong using O(log⁴M/ε² · (log log M + log(1/δ))) copies. Multiplying gives log⁴M · log D/ε⁴ up to the hidden factors.",
        "Gentle search itself rests on two older facts. The gentle measurement lemma (Lemma 11, attributed to Winter) says that if Tr(Eρ) ≥ 1 − ε and the outcome is accept, the new state is within 2√ε of ρ. The quantum OR bound (Lemma 14) decides whether some E_i accepts with probability at least c or all accept with probability at most c − ε, using O(log(1/δ) · log M/ε²) copies, with no dependence on D. Gentle search runs the OR test on halves of the list and recurses, spending accuracy α = ε/log₂M at each of the log₂M levels. Each OR test then needs about log M/α² = log³M/ε² copies, and log₂M levels of tests give the log⁴M/ε² of Lemma 15.",
      ],
      bullets: [
        "Baselines named in the paper: full tomography with O(D²/ε²) copies, and separate measurement of each E_i with Õ(M/ε²).",
        "Lower bound (Theorem 19): Ω(min{D², log M}/ε²) copies for any quantum procedure; the classical analogue (Theorem 16) is Ω(min{D, log M}/ε²).",
        "Promise version (Proposition 20): if each Tr(E_iρ) is promised to be either above a threshold or ε below it, O(log(M/δ)/ε²) copies suffice.",
        "Requirements listed in Section 7: collective measurements on about log D/ε² copies, and non-demolition measurements that keep the state usable over many sequential steps.",
      ],
    },
    {
      heading: "Copy budgets for 5 to 50 qubits at ε = 0.05",
      body: [
        "The table evaluates the leading term of each bound for d = 2ⁿ with all constants and hidden factors set to 1 and logarithms base 2. It is an illustration of scaling only: the true constants are unknown or large, and the bounds are upper bounds except the last column. The numbers were computed in check.py on 27 December 2026 with Python 3.13 and NumPy 2.5.3. The choice ε = 0.05 and the grid of n and M are this page’s own.",
      ],
      table: {
        caption: "Leading terms, constants dropped, ε = 0.05. Full tomography: d²/ε² (entangled) and d³/ε² (single-copy); separate: M log₂M/ε²; Aaronson: log₂⁴M · n/ε⁴; Bădescu–O’Donnell (B–O): log₂²M · n/ε⁴; lower bound: log₂M/ε².",
        headers: ["Qubits n", "M", "Full tomography, entangled", "Full tomography, single-copy", "Separate measurement", "Aaronson 2018", "B–O", "Lower bound"],
        rows: [
          ["5", "10³", "4.1 × 10⁵", "1.3 × 10⁷", "4.0 × 10⁶", "7.9 × 10⁹", "8.0 × 10⁷", "4.0 × 10³"],
          ["5", "10⁹", "4.1 × 10⁵", "1.3 × 10⁷", "1.2 × 10¹³", "6.4 × 10¹¹", "7.2 × 10⁸", "1.2 × 10⁴"],
          ["10", "10³", "4.2 × 10⁸", "4.3 × 10¹¹", "4.0 × 10⁶", "1.6 × 10¹⁰", "1.6 × 10⁸", "4.0 × 10³"],
          ["10", "10⁹", "4.2 × 10⁸", "4.3 × 10¹¹", "1.2 × 10¹³", "1.3 × 10¹²", "1.4 × 10⁹", "1.2 × 10⁴"],
          ["20", "10³", "4.4 × 10¹⁴", "4.6 × 10²⁰", "4.0 × 10⁶", "3.2 × 10¹⁰", "3.2 × 10⁸", "4.0 × 10³"],
          ["20", "10⁹", "4.4 × 10¹⁴", "4.6 × 10²⁰", "1.2 × 10¹³", "2.6 × 10¹²", "2.9 × 10⁹", "1.2 × 10⁴"],
          ["50", "10³", "5.1 × 10³²", "5.7 × 10⁴⁷", "4.0 × 10⁶", "7.9 × 10¹⁰", "8.0 × 10⁸", "4.0 × 10³"],
          ["50", "10⁹", "5.1 × 10³²", "5.7 × 10⁴⁷", "1.2 × 10¹³", "6.4 × 10¹²", "7.2 × 10⁹", "1.2 × 10⁴"],
        ],
      },
      after: [
        "Three things stand out. First, the full-tomography columns depend only on n and explode with it, while every shadow-tomography column grows only linearly in n: going from 5 to 50 qubits multiplies the B–O term by 10 and the entangled-tomography term by about 1.2 × 10²⁷. Second, at M = 10³ the plain method of measuring each observable separately beats both shadow bounds at every n in the table, because 1/ε⁴ = 160,000 is a heavy price; the shadow bounds win only when M is large. At n = 50 the B–O term drops below the separate count between M = 10⁵ (B–O 2.2 × 10⁹ against separate 6.6 × 10⁸) and M = 10⁶ (B–O 3.2 × 10⁹ against separate 8.0 × 10⁹). Third, the gap between the B–O column and the lower bound is a factor log₂M · n/ε², about 2 × 10⁴ at n = 5 and M = 10³, which shows how much room the theory still leaves.",
        "Swapping single-copy for entangled measurements in full tomography costs another factor of d, as Haah and co-authors proved: at 20 qubits that is the difference between 4.4 × 10¹⁴ and 4.6 × 10²⁰ copies.",
      ],
    },
    {
      heading: "Single-copy rivals with the published constants",
      body: [
        "Two competitors have explicit constants, so they can be compared at face value. Measuring each E_i on its own copies and using Hoeffding’s inequality with a union bound needs ⌈ln(2M/δ)/(2ε²)⌉ copies per observable. Classical shadows, in the formal Theorem 1 of Huang, Kueng and Preskill, use K = 2 log(2M/δ) groups of N = (34/ε²) · max‖O_i − tr(O_i)I/2ⁿ‖²_shadow snapshots and a median of means. For random Clifford measurements the squared shadow norm is at most 3 tr(O²) of the traceless part. For a rank-one projector |ψ⟩⟨ψ| the traceless part has tr(O²) = 1 − 1/d, close to 1; for a projector of rank d/2 it has tr(O²) = d/4. This page takes δ = 0.01, ε = 0.05 and natural logarithms, and rounds K and N up.",
      ],
      table: {
        caption: "Total copies or snapshots with explicit constants, ε = 0.05, δ = 0.01 (check.py, 27 December 2026). Clifford shadow values use the upper bound 3 tr(O²) on the squared shadow norm.",
        headers: ["Method and observables", "M = 10³", "M = 10⁶", "M = 10⁹"],
        rows: [
          ["Separate measurement, any E_i (copies per observable)", "2,442", "3,823", "5,205"],
          ["Separate measurement, any E_i (total)", "2.44 × 10⁶", "3.82 × 10⁹", "5.20 × 10¹²"],
          ["Clifford shadows, rank-one projectors, n = 20", "1.02 × 10⁶", "1.59 × 10⁶", "2.16 × 10⁶"],
          ["Clifford shadows, rank d/2 projectors, n = 5", "8.16 × 10⁶", "1.27 × 10⁷", "1.73 × 10⁷"],
          ["Clifford shadows, rank d/2 projectors, n = 20", "2.67 × 10¹¹", "4.17 × 10¹¹", "5.67 × 10¹¹"],
          ["Clifford shadows, rank d/2 projectors, n = 50", "2.87 × 10²⁰", "4.48 × 10²⁰", "6.09 × 10²⁰"],
          ["Number of median-of-means groups K", "25", "39", "53"],
        ],
      },
      after: [
        "For rank-one projectors, such as fidelities with M different pure target states, Clifford shadows are excellent: about 1.6 million snapshots answer a million questions on 20 or 50 qubits, below every shadow-tomography leading term in the previous table. For high-rank projectors the shadow norm grows with d and the single-copy method collapses; at n = 50 it needs more than 10²⁰ snapshots, while the B–O leading term is 3.2 × 10⁹ at M = 10⁶. Huang, Kueng and Preskill also prove a matching single-copy lower bound of order log(M) · max tr(O²)/ε², so this collapse is not a weakness of their analysis.",
        "Random Pauli shadows have the same shape with a different norm. For the two-outcome measurement (I + P)/2 of a weight-k Pauli string P, the traceless part is P/2, with squared shadow norm 3ᵏ/4 by the paper’s tensor-product bound. At M = 10⁶ this page’s budgets are 3.98 × 10⁵ for k = 1, 1.19 × 10⁶ for k = 2, 1.07 × 10⁷ for k = 4, 8.70 × 10⁸ for k = 8, 4.62 × 10¹⁴ for k = 20 and 9.52 × 10²⁸ for k = 50. Local observables are cheap; global ones are not, which is exactly where joint measurements earn their keep.",
      ],
    },
    {
      heading: "Measuring a near-certain projector: a 3-qubit simulation",
      body: [
        "To see the gentle measurement lemma at work, this page drew a random 3-qubit pure state |ψ⟩ (d = 8, NumPy generator seeded with 2026) and, for each η, built the rank-one projector E onto √(1 − η)|ψ⟩ + √η|φ⟩ with |φ⟩ orthogonal to |ψ⟩, so that Tr(Eρ) = 1 − η exactly. After the accept outcome the state is ρ′ = EρE/Tr(Eρ). The table lists the trace norm ‖ρ − ρ′‖₁, the trace distance T = ½‖ρ − ρ′‖₁ and the lemma’s bound 2√η. A second set of rows uses the mixed state 0.95|ψ⟩⟨ψ| + 0.05 I/8 and rank-7 projectors I − |b⟩⟨b|, with b = √t|ψ⟩ + √(1 − t)|φ⟩.",
      ],
      table: {
        caption: "Disturbance after the accept outcome (gentle.py, run on 27 December 2026 with Python 3.13, NumPy 2.5.3).",
        headers: ["State", "Acceptance probability", "‖ρ − ρ′‖₁", "Trace distance T", "Bound 2√(1 − acceptance)"],
        rows: [
          ["Pure, η = 0.1", "0.900000", "0.632456", "0.316228", "0.632456"],
          ["Pure, η = 0.01", "0.990000", "0.200000", "0.100000", "0.200000"],
          ["Pure, η = 0.001", "0.999000", "0.063246", "0.031623", "0.063246"],
          ["Pure, η = 0.0001", "0.999900", "0.020000", "0.010000", "0.020000"],
          ["Mixed, t = 0.5", "0.518750", "1.362625", "0.681312", "1.387444"],
          ["Mixed, t = 0.1", "0.898750", "0.607725", "0.303863", "0.636396"],
          ["Mixed, t = 0.01", "0.984250", "0.192156", "0.096078", "0.250998"],
          ["Mixed, t = 0", "0.993750", "0.012500", "0.006250", "0.158114"],
        ],
      },
      after: [
        "For pure states the bound is met with equality in the trace norm: the accepted state is a pure state with overlap 1 − η with |ψ⟩, and two such states differ by exactly 2√η in that norm, or √η in trace distance. Whichever normalisation a paper uses, the bound 2√η holds, and the square root is the point: shrinking η by a factor of 100 shrinks the damage only by 10. For the mixed state the bound holds with slack. A measurement with acceptance 0.5 on the pure state moves it by T = 0.707, so an uninformed measurement wrecks the state.",
        "Many gentle measurements in a row are a different matter. This page applied ten random rank-4 projectors in sequence to the same pure state, each built to contain a vector with overlap 0.99 with |ψ⟩; their rejection probabilities on the original state ranged from 0.0027 to 0.0080 and summed to 0.0583. The probability that all ten accepted was 0.894, below the 0.942 that the classical union bound 1 − Σ η_i would promise, and the final state sat at trace distance 0.115 from |ψ⟩. That is a single random instance, but it shows why Aaronson needs a quantum union bound (his Lemma 12, in Wilde’s version) rather than the classical one.",
      ],
    },
    {
      heading: "Thresholds over k copies make a test gentle",
      body: [
        "A single copy of a qubit with acceptance probability 0.3 is a bad candidate for a gentle test: either outcome is likely. Gentle search instead asks a question about many copies whose answer is almost certain. Take ρ = |ψ⟩⟨ψ| with |ψ⟩ = √0.7|0⟩ + √0.3|1⟩ and E = |1⟩⟨1|, and measure on k copies the projector onto “more than half of the copies are 1”. The probability of yes is a binomial tail q. Since ρ^⊗k is pure, the state after the likely answer no is at trace distance exactly √q from the original, by the same overlap argument as in the previous section.",
      ],
      code: {
        caption: "Run on 27 December 2026 with Python 3.13, NumPy 2.5.3. State vectors for k ≤ 11, binomial sums for larger k; the printed lines below the code are the output obtained.",
        lines: [
          "import numpy as np",
          "from math import comb, sqrt",
          "p = 0.3",
          "amp = np.array([sqrt(1 - p), sqrt(p)])",
          "for k in [1, 5, 11]:",
          "    v = amp",
          "    for _ in range(k - 1):",
          "        v = np.kron(v, amp)                      # k-copy state vector",
          "    ones = np.array([bin(x).count('1') for x in range(2**k)])",
          "    above = ones > k / 2",
          "    q = np.sum(v[above] ** 2)                    # P(answer is yes)",
          "    w = np.where(above, 0.0, v); w /= np.linalg.norm(w)  # state after no",
          "    T = np.sqrt(1 - (v @ w) ** 2)                # pure-state trace distance",
          "    print(f'k={k:3d}  P(yes)={q:.4f}  T after no={T:.4f}')",
          "for k in [25, 51, 101]:",
          "    q = sum(comb(k, j) * p**j * (1 - p)**(k - j) for j in range(k // 2 + 1, k + 1))",
          "    print(f'k={k:3d}  P(yes)={q:.2e}  T after no={sqrt(q):.2e}')",
          "# k=  1  P(yes)=0.3000  T after no=0.5477",
          "# k=  5  P(yes)=0.1631  T after no=0.4038",
          "# k= 11  P(yes)=0.0782  T after no=0.2797",
          "# k= 25  P(yes)=1.75e-02  T after no=1.32e-01",
          "# k= 51  P(yes)=1.36e-03  T after no=3.69e-02",
          "# k=101  P(yes)=1.29e-05  T after no=3.60e-03",
        ],
      },
      after: [
        "With 101 copies the answer no comes with probability 0.999987 and the 101-copy register is disturbed by trace distance 0.0036, so it can be handed to the next test. The disturbance falls exponentially in k because the binomial tail does, while it falls only as a square root in η for a single copy. The gap between the true value 0.3 and the threshold 0.5 does the work here; in gentle search that gap is a fraction of ε, which is why batches of order log M/ε² copies appear in the quantum OR bound. Bădescu and O’Donnell refine the same idea by adding exponentially distributed noise to the count before comparing it with the threshold, which keeps the post-test state close to the original in χ² divergence; they call this χ²-stable threshold reporting.",
      ],
    },
    {
      heading: "Tracing the online learner on one qubit",
      body: [
        "The other half of the procedure is classical. This page ran a matrix multiplicative weights learner on one qubit to show how a hypothesis can match ρ on a list without becoming ρ. The true state has Bloch vector (0.6, 0, 0.7). The six two-outcome measurements are E = (I + n·σ)/2 for the axes X, Y, Z, (X+Z)/√2, (X−Z)/√2 and (Y+Z)/√2, with true acceptance probabilities 0.8, 0.5, 0.85, 0.9596, 0.4646 and 0.7475. The target is ε = 0.1. Each round the learner is told the first measurement on which its prediction is off by more than ε, together with the sign of the error, and updates σ ∝ exp(−0.25 G), where G accumulates ±E for each flagged measurement. The learning rate 0.25 is an illustrative choice, and the flagged measurement is supplied exactly, which in the real procedure is the job of gentle search and fresh copies.",
      ],
      table: {
        caption: "One-qubit matrix multiplicative weights trace (mmw.py with SciPy 1.18.1 expm, 27 December 2026). Error = predicted minus true acceptance probability.",
        headers: ["Round", "Hypothesis Bloch (x, z)", "Largest error on the list", "Flagged measurement", "Its error"],
        rows: [
          ["1", "(0.000, 0.000)", "0.4596", "X", "−0.3000"],
          ["2", "(0.124, 0.000)", "0.4157", "X", "−0.2378"],
          ["3", "(0.245, 0.000)", "0.3730", "X", "−0.1775"],
          ["4", "(0.358, 0.000)", "0.3500", "X", "−0.1208"],
          ["5", "(0.462, 0.000)", "0.3500", "Z", "−0.3500"],
          ["6", "(0.460, 0.115)", "0.2925", "Z", "−0.2925"],
          ["7", "(0.454, 0.227)", "0.2366", "Z", "−0.2366"],
          ["8", "(0.444, 0.333)", "0.1851", "Z", "−0.1836"],
          ["9", "(0.431, 0.431)", "0.1552", "Z", "−0.1347"],
          ["10", "(0.415, 0.519)", "0.1295", "(X+Z)/√2", "−0.1295"],
          ["11", "(0.463, 0.562)", "0.0972", "none", "stop"],
        ],
      },
      after: [
        "Ten updates were enough. The final hypothesis predicts 0.7316, 0.5, 0.7809, 0.8624, 0.4652 and 0.6986 for the six measurements, all within 0.1 of the truth, yet its Bloch vector (0.463, 0, 0.562) is at trace distance 0.097 from ρ. The y component never moved because no flagged measurement involved Y, and the learner never needed it. The mistake bound O(n/ε²) of Aaronson, Chen, Hazan, Kale and Nayak would allow on the order of 100 rounds for n = 1 and ε = 0.1 with constants dropped; the worst case is far from this friendly example. What matters for shadow tomography is that the bound does not mention M: adding a million more measurements to the list cannot force more than O(n/ε²) updates.",
      ],
    },
    {
      heading: "From log⁴M to log²M: privacy and threshold search",
      body: [
        "Aaronson and Rothblum, in a paper posted on 18 April 2019, observed that gentleness and differential privacy describe the same property from two sides. A measurement on n registers is α-gentle on product states if no outcome moves any product input by more than α; it is differentially private if changing one register changes every outcome probability by at most a factor e^ε. Their Theorem 5 shows that gentleness with α ≤ 1/4.01 implies O(α)-privacy, and that privacy implies O(ε√n)-gentleness for product measurements, with the √n factor unavoidable. Privacy tools, such as private multiplicative weights, then become gentle quantum procedures.",
        "Their Theorem 9, quantum private multiplicative weights, is online and gentle and uses O((log²m + log(1/δ)) · log²d · log(1/β)/ε⁸) copies. They note that the dependence on d and 1/ε is worse than Aaronson’s and conjecture that this is an artefact of the analysis. The running time is roughly O(mL) + d^(O(1)), better than Aaronson’s d^(O(log log d)), and they show that, if one-way functions need 2^(Ω(n)) time to invert, no online or gentle procedure can avoid d^(Ω(1)) time.",
        "Bădescu and O’Donnell kept the best of both. Their Threshold Search (Theorem 1.1) finds, among observables of which at least one has expectation at least 1/2, one with expectation at least 1/2 − ε, using O(log²m/ε²) copies up to log(1/δ) factors, a quadratic improvement on Aaronson’s log⁴m. Plugged into the online learner it gives shadow tomography with ((log²m + L) · log d/ε⁴) · O(L) copies, L = log(log d/(δε)), which they describe as matching the best known dependence on m, d and ε at once.",
      ],
      table: {
        caption: "Published copy bounds for shadow tomography and its single-copy and few-copy relatives, as stated in the sources opened for this page. Õ hides logarithmic factors.",
        headers: ["Year (arXiv)", "Authors", "Measurements", "Copies"],
        rows: [
          ["Earlier draft", "Aaronson (footnote 3 of the 2018 revision)", "Joint, many copies", "Õ(log⁴M · log d/ε⁵)"],
          ["2018", "Aaronson (arXiv version 2)", "Joint, many copies", "Õ(log⁴M · log d/ε⁴)"],
          ["2019", "Aaronson, Rothblum", "Joint, online, gentle", "Õ(log²M · log²d/ε⁸)"],
          ["2020", "Bădescu, O’Donnell", "Joint, online", "Õ(log²M · log d/ε⁴)"],
          ["2020", "Huang, Kueng, Preskill (classical shadows)", "Single copy, random Clifford", "O(log M · max tr(O²)/ε²)"],
          ["2021", "Chen, Cotler, Huang, Li (lower bound)", "Single copy, any", "Ω(min(M, 2ⁿ))"],
          ["2024", "King, Gosset, Kothari, Babbush", "Two copies, all n-qubit Paulis", "O(n log(n/ε)/ε⁴)"],
          ["2018", "Aaronson (lower bound)", "Any", "Ω(min{d², log M}/ε²)"],
        ],
      },
    },
    {
      heading: "Two-copy experiments: what has and has not been run",
      body: [
        "No device has executed gentle search, a quantum OR test or any of the procedures in the table above with joint measurements on many copies. The experiments that come closest test a narrower claim: that a learner who can hold two copies at once and measure them jointly needs far fewer experiments than one who measures copies separately.",
        "Huang, Broughton, Cotler, Chen, Li, Mohseni, Neven, Babbush, Kueng, Preskill and McClean reported such an experiment (arXiv December 2021; Science volume 376, pages 1182–1186) on Google’s Sycamore processor. They used up to 40 qubits, half holding the system and half acting as memory, so the learned states had up to 20 qubits. The states had the form 2⁻ⁿ(I + αP) with α = ±0.95 and an unknown Pauli P, and the learner had to say which of two Pauli observables had the larger magnitude. The quantum-enhanced learner stored two copies and made a Bell measurement across them; the conventional learner used random Pauli classical shadows. The authors report that with up to 5,000 experiments the conventional strategy reached 70 percent accuracy only for n = 2, 4, 6 and 8 and stayed near chance from n = 10, and they report a substantial advantage for the two-copy strategy. Their abstract mentions up to 40 superconducting qubits and 1,300 gates across the experiments.",
        "On the theory side, King, Gosset, Kothari and Babbush (arXiv April 2024) showed that two-copy Clifford measurements suffice for shadow tomography of all n-qubit Pauli observables with O(n log(n/ε)/ε⁴) samples and time poly(2ⁿ, 1/ε), using Bell sampling on ρ ⊗ ρ to learn magnitudes and a classical stand-in state to learn signs. They cite the single-copy lower bound Ω(2ⁿ/ε²) for the same task, so for Paulis the two-copy gap is proven. Their method covers Paulis and fermionic operators, not arbitrary two-outcome measurements, and they leave arbitrary Pauli subsets open.",
      ],
      bullets: [
        "Shown on hardware: joint Bell measurements on two copies of up to 20-qubit states give a learning advantage over single-copy Pauli shadows for one task, as reported by the authors.",
        "Not shown: polylog(M) copies for arbitrary measurements, gentle reuse of copies, quantum OR tests, or any run of Aaronson’s, Aaronson–Rothblum’s or Bădescu–O’Donnell’s procedures.",
        "Not shown: an advantage on a task with practical value outside learning-theory benchmarks.",
      ],
    },
    {
      heading: "Open problems and how to read claims about it",
      body: [
        "The M dependence sits between log M (lower bound) and log²M (Bădescu–O’Donnell). Bădescu and O’Donnell write that getting O(log m) with polynomial dependence on log d/ε would be extremely compelling, partly because it would yield full tomography with Õ(d²) copies through a covering argument. Aaronson asked whether polylog(M) copies independent of d might suffice; his lower bound does not rule it out. The ε dependence is also open: the bounds pay ε⁻⁴, the lower bound only ε⁻².",
        "Aaronson also asked for procedures that avoid collective and non-demolition measurements, and for hyperefficient procedures whose time is polynomial in log d. His Propositions 21 and 22 show that hyperefficiency would imply BQP/qpoly = BQP/poly and would rule out quantum copy-protected software, so it is unlikely in general; Aaronson and Rothblum’s d^(Ω(1)) time lower bound under a one-way-function assumption points the same way.",
        "When an article says a method learns a quantum state “from exponentially fewer measurements”, three questions sort the claims. Does it predict a fixed list of properties or reconstruct the state? Are measurements single-copy or joint across copies, and how many copies at once? Is the count proven for all observables, or only for local, low-rank or Pauli ones? Classical shadows answer single-copy and restricted observables; Aaronson’s shadow tomography answers joint and arbitrary; two-copy Bell sampling sits between, for Paulis.",
      ],
    },
  ],
  refs: [
    { title: "Shadow Tomography of Quantum States (S. Aaronson)", url: "https://arxiv.org/pdf/1711.01053", publisher: "arXiv:1711.01053v2; STOC 2018, pages 325–338", note: "Opened 27 December 2026. Full text: checked Problem 1 and Theorem 2 (Õ(log(1/δ) · log⁴M · log D/ε⁴), what the tilde hides), footnote 3 on the earlier ε⁻⁵ version, the full-tomography and separate-measurement baselines, Lemma 11 (gentle measurement, 2√ε), Lemma 12 (quantum union bound), Lemma 14 (quantum OR, O(log(1/δ) log M/ε²) copies) and Lemma 15 (gentle search with α = ε/log₂M), the lower bounds of Theorems 16 and 19 and Proposition 20, the D^(O(ε⁻² log log D)) classical cost, the discussion of Brandão et al., Corollaries 7–10 on applications, and the open problems of Section 7 including Propositions 21 and 22." },
    { title: "Online Learning of Quantum States (S. Aaronson, X. Chen, E. Hazan, S. Kale, A. Nayak)", url: "https://arxiv.org/abs/1802.09025v2", publisher: "arXiv:1802.09025; DOI 10.1088/1742-5468/ab3988", note: "Opened 27 December 2026. Abstract page: checked the authors, submission on 25 February 2018 and version 2 of 1 October 2018, the DOI, the O(n/ε²) mistake bound, the O(√(Tn)) regret bound, the link to Aaronson’s 2007 PAC-learning theorem and the three proof approaches." },
    { title: "Gentle Measurement of Quantum States and Differential Privacy (S. Aaronson, G. N. Rothblum)", url: "https://arxiv.org/pdf/1904.08747", publisher: "arXiv:1904.08747", note: "Opened 27 December 2026. Full text: checked Definition 1 (α-gentle), Definition 3 (quantum differential privacy), Theorem 5 (gentleness and privacy imply each other on product states, α ≤ 1/4.01, the √n factor), Theorem 9 (online, gentle shadow tomography with O((log²m + log 1/δ) log²d log(1/β)/ε⁸) copies), the O(mL) + d^(O(1)) running time and the d^(Ω(1)) time lower bound under a one-way-function assumption. The abstract page the same day gave the single version of 18 April 2019." },
    { title: "Improved quantum data analysis (C. Bădescu, R. O’Donnell)", url: "https://arxiv.org/abs/2011.10908v4", publisher: "arXiv:2011.10908; TheoretiCS, DOI 10.46298/theoretics.24.7", note: "Opened 27 December 2026. Abstract page: checked submission on 22 November 2020, version 4 of 15 March 2024, the DOI and the stated bounds for Threshold Search, shadow tomography and hypothesis selection. Full text at arxiv.org/pdf/2011.10908 the same day: checked Theorem 1.1 (Threshold Search), Theorem 1.4 (shadow tomography with L = log(log d/(δε))), the online setting, χ²-stable threshold reporting, the comparison with Aaronson and Aaronson–Rothblum, and the remark that reducing log²m to log m would be extremely compelling." },
    { title: "Sample-optimal tomography of quantum states (J. Haah, A. W. Harrow, Z. Ji, X. Wu, N. Yu)", url: "https://arxiv.org/pdf/1508.01797v2", publisher: "arXiv:1508.01797", note: "Opened 27 December 2026. Full text: checked the upper bound O((dr/ε²) log(d/ε)) for trace distance with joint measurements, the joint-measurement lower bound of Theorem 3, and the single-copy lower bound of Theorem 4, of order d³/ε² for full-rank states." },
    { title: "Efficient quantum tomography (R. O’Donnell, J. Wright)", url: "https://www.arxiv.org/abs/1508.01907", publisher: "arXiv:1508.01907", note: "Opened 27 December 2026. Abstract page: checked submission on 8 August 2015 and revision of 13 September 2015, the O(rank(ρ) · d/ε²) copy bound for trace-distance tomography (at most O(d²/ε²)), the O(d/ε) bound for squared Frobenius error, and the spectrum and PCA results." },
    { title: "Predicting Many Properties of a Quantum System from Very Few Measurements (H.-Y. Huang, R. Kueng, J. Preskill)", url: "https://arxiv.org/pdf/2002.08953v2", publisher: "arXiv:2002.08953; Nature Physics, DOI 10.1038/s41567-020-0932-7", note: "Opened 27 December 2026. Full text: checked the formal Theorem 1 (K = 2 log(2M/δ), N = 34/ε² times the squared shadow norm, median of means), the Clifford bound 3 tr(O²), the Pauli bounds 4ᵏ‖O‖∞² and 3ᵏ for tensor products, and the single-copy lower bounds. The abstract page (version 2 of 22 April 2020, first submitted 18 February 2020) gave the DOI." },
    { title: "Exponential separations between learning with and without quantum memory (S. Chen, J. Cotler, H.-Y. Huang, J. Li)", url: "https://arxiv.org/abs/2111.05881", publisher: "arXiv:2111.05881", note: "Opened 27 December 2026. Abstract page: checked submission on 10 November 2021, the Ω(min(M, 2ⁿ)) lower bound for shadow tomography without quantum memory, and the Ω(2^((n−k)/3)) bound for learners with k qubits of memory against O(n) with n qubits." },
    { title: "Quantum advantage in learning from experiments (H.-Y. Huang, M. Broughton, J. Cotler, S. Chen, J. Li, M. Mohseni, H. Neven, R. Babbush, R. Kueng, J. Preskill, J. R. McClean)", url: "https://arxiv.org/pdf/2112.00778", publisher: "arXiv:2112.00778; Science 376, 1182–1186", note: "Opened 27 December 2026. Full text: checked the Sycamore experiment with up to 40 qubits split into system and memory, the states 2⁻ⁿ(I + αP) with α = ±0.95, the two-copy Bell measurement, the Pauli-shadow baseline reaching 70 percent only for n = 2 to 8 with up to 5,000 experiments, and Theorems 1–3. The Google Research publication page the same day gave the Science volume and pages and the 40-qubit, 1,300-gate figures." },
    { title: "Triply efficient shadow tomography (R. King, D. Gosset, R. Kothari, R. Babbush)", url: "https://arxiv.org/pdf/2404.19211", publisher: "arXiv:2404.19211", note: "Opened 27 December 2026. Full text: checked the definition of triply efficient, Theorem 6 (O(log|S|/ε⁴) two-copy measurements for any Pauli subset), Theorem 7 (all Paulis with O(n log(n/ε)/ε⁴) samples and poly(2ⁿ, 1/ε) time), the three stages built on Bell sampling, the cited single-copy lower bound Ω(2ⁿ/ε²), and the stated limitations including Conjecture 13." },
  ],
};
