import type { DeepProfile } from "../deepTypes";

export const babbushLinearTComplexitySpectra2018Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "The claim, stated carefully: what grows linearly and what does not",
      body: [
        "The title promises linear T complexity, and the phrase is easy to misread. What grows linearly with the number of spin-orbitals N is the cost of one call to the encoding circuits: SELECT, which applies the ℓ-th Pauli string of the Hamiltonian when an index register reads ℓ, and PREPARE, which loads the weights of those strings into a superposition. The paper’s Fig. 19 gives SELECT for the Hubbard model at 10N + O(log N) T gates, and Figs. 14 and 16 give 12N + 8 log N + O(1) for SELECT and 6N + O(μ + log N) for PREPARE in plane-wave electronic structure, where μ is the number of bits used for each weight.",
        "The algorithm then calls these circuits many times. Phase estimation on the qubitized walk needs a number of queries that the paper’s Eq. 26 bounds by about 4.44 × λ/ΔE, where λ is the sum of the absolute values of the weights and ΔE the energy error. Both λ and the per-call cost grow with N, so the total does not grow linearly. For the Hubbard model at u = 4t and a fixed absolute error of t/100, Eq. 63 bounds the total by 1.8 × 10⁴ N² T gates; for jellium at fixed density the paper bounds it by O(N³/ΔE).",
        "The second half of the claim is about error. Because phase estimation runs on the walk itself rather than on an approximation of e^(−iHt), there is no Trotter error and no truncated series. The abstract says the spectra are encoded exactly up to the error of synthesising rotations; the remaining error budget goes to the μ-bit coefficients and to phase estimation, whose bits the paper chooses from ΔE.",
      ],
    },
    {
      heading: "Unary iteration traced by hand for five indices",
      body: [
        "Unary iteration is the paper’s central trick, so it is worth following one sweep gate by gate. The example here is chosen for this page: L = 5 terms, so the index register needs three bits b2 b1 b0 and holds a value from 0 to 4. There is also an outer control qubit c, because SELECT must act only when the walk asks it to. The goal is a flag qubit that is 1 exactly when c = 1 and the index equals ℓ, for each ℓ in turn, so that the ℓ-th operation can be applied under that flag.",
        "The construction splits the range of indices at the highest bit on which its ends differ. For [0, 5) that is b2: indices 0 to 3 have b2 = 0 and index 4 has b2 = 1. An AND gate computes c ∧ ¬b2 into a new flag, which marks the left half. Inside the left half the split is on b1, then on b0, until a single index is reached. The trick that saves gates is moving right: if a flag f′ = f ∧ ¬b is already computed, a CNOT from the parent flag f turns it into f ∧ b, the flag for the right half, with no T gates. Erasing a temporary AND by measurement costs no T gates either, following Gidney’s construction.",
        "The table lists every step for L = 5. Only four steps are AND gates, so the sweep costs 4 × 4 = 16 T gates, which is 4L − 4. Notice the last leaf: index 4 is the only value with b2 = 1 that the register can hold, so the circuit never looks at b1 or b0 there. That is the saving the paper describes as removing controls that would test for indices above L − 1, and it is why the count is exact for any L, not only for powers of two.",
      ],
      table: {
        caption: "One unary-iteration sweep over L = 5 indices, traced for this page with the recursive simulation in the code listing below. f1, f2 and f3 are temporary flag qubits; each AND costs 4 T gates and each CNOT or measured erasure costs none.",
        headers: ["Step", "Gate", "Flag now marks", "T gates"],
        rows: [
          ["1", "AND(c, NOT b2) into f1", "indices 0–3", "4"],
          ["2", "AND(f1, NOT b1) into f2", "indices 0–1", "4"],
          ["3", "AND(f2, NOT b0) into f3; apply term 0 under f3", "index 0", "4"],
          ["4", "CNOT f2 → f3; apply term 1 under f3", "index 1", "0"],
          ["5", "erase f3 by measurement; CNOT f1 → f2", "indices 2–3", "0"],
          ["6", "AND(f2, NOT b0) into f3; apply term 2", "index 2", "4"],
          ["7", "CNOT f2 → f3; apply term 3", "index 3", "0"],
          ["8", "erase f3 and f2; CNOT c → f1; apply term 4", "index 4", "0"],
          ["9", "erase f1 by measurement", "nothing", "0"],
          ["Total", "4 ANDs", "each index fired once", "16 = 4 × 5 − 4"],
        ],
      },
      code: {
        caption: "Unary iteration as a classical simulation: walk the range, count AND gates, and check that each index value switches on exactly its own leaf. Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3; the output is shown below.",
        lines: [
          "import math",
          "def unary(lo, hi, ctrl, bits, fired):",
          "    # walk the range [lo, hi); return the number of AND gates used",
          "    if hi - lo == 1:",
          "        if ctrl: fired.append(lo)",
          "        return 0",
          "    b = (lo ^ (hi - 1)).bit_length() - 1        # bit that splits the range",
          "    mid = ((lo >> (b + 1)) << (b + 1)) | (1 << b)",
          "    anc = ctrl and not bits[b]                    # AND gate: 4 T",
          "    n = 1 + unary(lo, mid, anc, bits, fired)",
          "    anc ^= ctrl                                   # CNOT: now ctrl AND bits[b]",
          "    return n + unary(mid, hi, anc, bits, fired)   # uncompute by measurement",
          "",
          "for L in (5, 12, 72):",
          "    nb = math.ceil(math.log2(L)); ok = True",
          "    for x in range(L):",
          "        fired = []",
          "        ands = unary(0, L, True, [(x >> k) & 1 for k in range(nb)], fired)",
          "        ok &= fired == [x]",
          "    print(f'L={L}: ANDs={ands}, T={4*ands}, every index fires once: {ok}')",
        ],
      },
      after: [
        "Output: L=5: ANDs=4, T=16, every index fires once: True. L=12: ANDs=11, T=44, every index fires once: True. L=72: ANDs=71, T=284, every index fires once: True. A longer version of the same check, run for every L from 2 to 300 and with the outer control both on and off, found exactly L − 1 ANDs in every case and no leaf firing when the control was off.",
      ],
    },
    {
      heading: "What the sweep saves, counted for this page",
      body: [
        "The paper says the naive approach, in which each of the L operations is controlled separately on all index bits, costs O(L log L) T gates. To put numbers on that, this page assumes the cheapest naive version: for each index, a chain of n = ⌈log₂ L⌉ temporary ANDs combines the outer control with the n index bits (or their negations), at 4 T gates each, erased for free. That is 4nL T gates. The paper also quotes 6L − 4 for the earlier select construction it improves on. The table compares the three.",
        "The ratio grows with log L, as expected, and passes ten at L = 800. More important than the ratio is that the unary cost is independent of what the operations are: the T gates all sit in the index logic, and the applied Pauli strings or CNOT patterns are Clifford. That is why the same sweep serves for SELECT, for the selected Majorana operator and for QROM lookups, and why the QROM cost does not depend on the word length.",
      ],
      table: {
        caption: "T gates to address L indices once. The 4L − 4 and 6L − 4 formulas are from the paper’s Section III A; the total-control column uses this page’s stated assumption of n temporary ANDs per index. Computed for this page in Python on 29 December 2026.",
        headers: ["L", "Index bits n", "Unary iteration 4L − 4", "Earlier construction 6L − 4", "Total control 4nL", "Total control ÷ unary"],
        rows: [
          ["8", "3", "28", "44", "96", "3.4"],
          ["36", "6", "140", "212", "864", "6.2"],
          ["72", "7", "284", "428", "2,016", "7.1"],
          ["200", "8", "796", "1,196", "6,400", "8.0"],
          ["800", "10", "3,196", "4,796", "32,000", "10.0"],
        ],
      },
    },
    {
      heading: "Recounting λ for 3×3 and 4×4 Hubbard lattices",
      body: [
        "The number of walk steps is proportional to λ, so it is worth checking the paper’s value directly. For this page the spinful Hubbard model was written out as qubit operators with the Jordan–Wigner transform on 3×3 and 4×4 square lattices with periodic boundaries, at t = 1 and u = 4, every Pauli string and its coefficient collected, and the result checked against the fermionic matrix on a three-site ring with six qubits. The coefficients that came out match the paper’s Eq. 57: t/2 on every XZ…ZX and YZ…ZY hopping string, u/4 on each on-site ZZ pair (u/8 for each of the two ordered spin pairs), u/4 on each single Z, and a constant uN/4.",
        "On the 3×3 lattice, with N = 18 spin-orbitals, there are 18 bonds, so 18 × 2 spins × 2 strings = 72 hopping terms of weight 0.5, plus 9 ZZ terms and 18 Z terms of weight 1: 99 non-constant terms. Their absolute weights add to 36 + 9 + 18 = 63. The paper’s Eq. 60, λ = 2Nt + Nu/2, gives 36 + 36 = 72. The hopping part agrees exactly with 2Nt; the interaction part sums to 3Nu/8 = 27 rather than Nu/2 = 36. The 4×4 lattice repeats the pattern, as the table shows.",
        "What does the gap mean? A block encoding may always use a larger normalisation than the minimum, for example by splitting a term into two copies, so λ = 4Nt at u = 4t is valid; it just costs more queries. At u = 4t the strict sum is 3.5Nt, 12.5 per cent lower. The paper’s SELECT uses flag registers U and V to choose between the single-site Z terms, the ZZ terms and hopping, and the extra Nu/8 presumably comes from how those branches are weighted; we could not confirm that from the text, so the reported counts are best read as slightly conservative on this point rather than as wrong.",
      ],
      table: {
        caption: "λ for small Hubbard lattices at t = 1, u = 4, computed for this page from an explicit Jordan–Wigner decomposition (constant term excluded), next to the paper’s Eq. 60. Query counts use 4.44 × λ/ΔE with ΔE = t/100 and T ≈ 10N per query; these lattices are not in the paper and the costs are illustrations.",
        headers: ["Lattice", "N", "Pauli terms", "λ, strict sum", "λ, Eq. 60", "Walk queries (strict / Eq. 60)", "T gates ≈ 10N × queries"],
        rows: [
          ["3×3", "18", "99", "63", "72", "about 28,000 / 32,000", "about 5.0 × 10⁶ / 5.8 × 10⁶"],
          ["4×4", "32", "176", "112", "128", "49,760 / 56,869", "1.6 × 10⁷ / 1.8 × 10⁷"],
        ],
      },
    },
    {
      heading: "Where 10N and 24N come from: reading Table VI",
      body: [
        "The paper’s Table VI is the most useful one for anyone recounting its estimates, because it lists for every case how many walk queries are made and how many selected-Majorana and QROM subcircuits those queries use. Dividing by the number of queries gives the recipe for one walk step.",
        "For the Hubbard rows, each step uses two selected Majorana operators over all N modes and one over N/2 modes. At about 4 T gates per index each, that is 2 × 4N + 4 × N/2 = 10N, the SELECT cost of Fig. 19. Fig. 19’s own caption notes that one indexed operation has no spin dependence and so costs about 2N. For jellium each step uses three Majorana operators over N modes and two QROM lookups over 3N/2 entries, 12N + 2 × 6N = 24N, which is the coefficient in Eq. 54. The table checks the reported totals against those per-step costs.",
        "The agreement within a few per cent shows that the T cost is almost entirely SELECT and PREPARE, and that the paper’s logical numbers can be reproduced from three inputs: λ, ΔE and the per-step formula. The larger rows sit slightly off the formula (8,571 against 8,000 for N = 800) because the O(log N) terms and rounding in the tables are not included in 10N.",
      ],
      table: {
        caption: "Reported walk queries (Table VI) and logical T counts (Tables III and IV) from arXiv 1805.03662, with T gates per query and the per-step formula computed for this page.",
        headers: ["System", "N", "Walk queries", "Logical T count", "T per query", "Per-step formula"],
        rows: [
          ["Hubbard 6×6", "72", "1.3 × 10⁵", "9.3 × 10⁷", "715", "10N = 720"],
          ["Hubbard 8×8", "128", "2.3 × 10⁵", "2.9 × 10⁸", "1,261", "10N = 1,280"],
          ["Hubbard 20×20", "800", "1.4 × 10⁶", "1.2 × 10¹⁰", "8,571", "10N = 8,000"],
          ["Jellium", "54", "1.4 × 10⁴", "1.8 × 10⁷", "1,286", "24N = 1,296"],
          ["Jellium", "1024", "1.8 × 10⁶", "4.3 × 10¹⁰", "23,889", "24N = 24,576"],
        ],
      },
    },
    {
      heading: "The physical estimates, and what sets their run time",
      body: [
        "Section VI turns logical counts into hardware. The authors assume a planar surface-code array with 1 µs error-detection rounds, a matching decoder that keeps pace, and distillation that delivers one T state at a time from a layout of smaller factories feeding a larger one. They pick the code distance so the chance of a logical error stays near 1 per cent and set the error target for each T state from the total T count. Table VII reports the results at physical error rates of 10⁻³ and 10⁻⁴.",
        "Two derived numbers make Table VII easier to read. Dividing run time by T count gives the time per T gate, between about 160 and 230 µs in the rows below, so the run time is set by the rate of the single T-state pipeline rather than by the data qubits. Dividing physical by logical qubits gives the overhead per logical qubit, about 11,000 to 18,000 at 10⁻³, which includes the distillation footprint spread over the data. Both are computed here from the paper’s rows, not stated by the authors.",
      ],
      table: {
        caption: "Reported logical and physical resources at a physical error rate of 10⁻³ (Tables III, IV and VII of arXiv 1805.03662). The last two columns are computed for this page from those values.",
        headers: ["System", "Logical qubits", "Logical T count", "Physical qubits", "Run time", "Physical per logical", "µs per T gate"],
        rows: [
          ["Hubbard 6×6, N = 72", "105", "9.3 × 10⁷", "1.4 × 10⁶", "4.6 h", "about 13,000", "178"],
          ["Hubbard 20×20, N = 800", "842", "1.2 × 10¹⁰", "1.4 × 10⁷", "6.7 × 10² h", "about 16,600", "201"],
          ["Jellium, N = 54", "123", "1.8 × 10⁷", "1.4 × 10⁶", "0.82 h", "about 11,400", "164"],
          ["Jellium, N = 1024", "1136", "4.3 × 10¹⁰", "2.0 × 10⁷", "2.7 × 10³ h", "about 17,600", "226"],
        ],
      },
      after: [
        "At 10⁻⁴ the same Hubbard 6×6 case needs 4.4 × 10⁵ physical qubits and 2.6 hours, and the 54-orbital jellium case 3.9 × 10⁵ qubits and 0.43 hours, by the authors’ estimates. The run times fall to a little over half of their 10⁻³ values while the logical T counts stay the same, so the gain from better hardware is mostly in qubit count.",
      ],
    },
    {
      heading: "How later estimates moved, by target",
      body: [
        "Follow-up work split along the two kinds of target in the paper. For molecules, the same group kept the qubitized walk and the unary-iteration toolkit and changed how the Hamiltonian is written, so that λ and the cost per step fell. For the Hubbard model, where the natural target is energy per site, Trotter methods came back once their error was bounded more tightly. The table lists figures from sources opened for this page; they are each group’s reported estimates under their own assumptions, so they are a snapshot, not a ranking.",
      ],
      table: {
        caption: "Selected later resource estimates, as reported by their authors. Absolute and relative precision targets are not comparable with each other.",
        headers: ["Year", "Authors", "Method", "Target", "Reported figure"],
        rows: [
          ["2018", "Babbush et al.", "Qubitized phase estimation", "Hubbard 8×8, error t/100", "2.9 × 10⁸ T, 2.1 × 10⁶ physical qubits, 15 h at 10⁻³"],
          ["2019", "Berry, Gidney, Motta, McClean, Babbush", "Qubitization, sparse and low-rank", "FeMoco, arbitrary basis", "about 700 times less spacetime volume than prior quantum algorithms"],
          ["2020", "Kivlichan et al.", "Split-operator Trotter", "Hubbard 8×8, error τ/100", "5.0 × 10⁹ T, 4.2 × 10⁵ physical qubits, 130 h at 10⁻³"],
          ["2020", "Kivlichan et al.", "Split-operator Trotter", "Hubbard 8×8, 0.5% of system energy", "9.9 × 10⁶ to 2.3 × 10⁷ T, 0.28 to 0.60 h at 10⁻³"],
          ["2021", "Campbell", "Improved and plaquette Trotter", "Hubbard 8×8 and 16×16", "5.5 to 9 times fewer non-Clifford gates than the best previous"],
          ["2021", "Lee et al.", "Qubitization with tensor hypercontraction", "FeMoco", "about 4 × 10⁶ physical qubits, under four days"],
          ["2024", "Yoshioka et al.", "Logical-level estimates against tensor networks", "2D Hubbard ground state", "crossover at hours on a few hundred thousand physical qubits"],
        ],
      },
      after: [
        "At the same absolute target, Kivlichan and co-authors’ Trotter estimate for 8×8 needs about 17 times more T gates than this paper (5.0 × 10⁹ against 2.9 × 10⁸), but about five times fewer physical qubits. At relative precision, the order reverses: their 2.3 × 10⁷ T gates is about 12.6 times fewer than the 2.9 × 10⁸ reported here for an absolute target.",
      ],
    },
    {
      heading: "What the paper is often quoted as saying",
      body: [
        "Four short summaries circulate; each needs a qualifier.",
      ],
      bullets: [
        "“Chemistry in linear time.” The linear cost is per oracle call. The total T count grows as N² for the Hubbard model at fixed absolute error and is bounded by O(N³/ΔE) for jellium.",
        "“A million qubits for a useful simulation.” The million-qubit figure is the authors’ estimate at a 10⁻³ error rate for the smallest instances they considered beyond classical reach, under 2018 surface-code assumptions. At 10⁻⁴ their own numbers drop to a few hundred thousand.",
        "“No simulation error.” The walk has no Trotter or truncation error, but rotation synthesis, finite coefficient precision and phase estimation still contribute, and the result is only as good as the overlap of the input state with the target eigenstate.",
        "“It beats Trotter.” It did for the absolute targets the paper chose. For energy per site, Kivlichan and co-authors and later Campbell reported cheaper Trotter estimates.",
      ],
    },
    {
      heading: "Questions the paper left open",
      body: [
        "The first is the size of λ. Every follow-up for molecules is, at heart, a way to write the same Hamiltonian with a smaller λ or a cheaper SELECT, and the paper’s Hubbard λ itself has slack, as the recount above shows. The second is initial states: the number of phase-estimation runs depends on an overlap the paper does not estimate.",
        "The third is the precision target. The paper’s Section V D sketches how its circuits could be combined with locality-based patching methods to reach lower scaling at extensive error, but it does not price that route. Whether qubitized walks or Trotter steps are cheaper for a given lattice question is still answered case by case, in estimates such as those in the table above, rather than by a general rule.",
      ],
    },
  ],
  refs: [
    {
      title: "Encoding Electronic Spectra in Quantum Circuits with Linear T Complexity (arXiv abstract page)",
      url: "https://arxiv.org/abs/1805.03662",
      publisher: "arXiv (R. Babbush, C. Gidney, D. W. Berry, N. Wiebe, J. McClean, A. Paler, A. Fowler, H. Neven), arXiv:1805.03662",
      note: "Opened 29 December 2026. Checked the title, the eight authors, submission on 9 May 2018 and version 2 of 19 September 2018, the DOI 10.1103/PhysRevX.8.041015, and the abstract: exact encoding up to rotation synthesis, O(λ/ε) queries in the qubitization framework, T cost in N and log(1/ε), and about a million superconducting qubits for hours at a 10⁻³ error rate.",
    },
    {
      title: "Encoding Electronic Spectra in Quantum Circuits with Linear T Complexity (full text)",
      url: "https://arxiv.org/pdf/1805.03662",
      publisher: "arXiv, full text of arXiv:1805.03662",
      note: "Opened 29 December 2026. Read the full text: affiliations; Tables I and II of earlier methods; unary iteration with 4L − 4 T gates and the 6L − 4 comparison; selected Majorana operators, QROM and coherent alias sampling at 4(L + μ) + O(log L); Eqs. 26, 52–54 and 56–64; SELECT costs 12N + 8 log N + O(1) and 10N + O(log N); Tables III to VII; and the Section VI surface-code assumptions.",
    },
    {
      title: "Hamiltonian Simulation by Qubitization",
      url: "https://arxiv.org/abs/1610.06546",
      publisher: "arXiv (G. H. Low, I. L. Chuang), arXiv:1610.06546; Quantum 3, 163 (2019)",
      note: "Opened 29 December 2026. Checked the abstract: a Hamiltonian given as the projection of one oracle onto a state prepared by another, O(t + log(1/ε)) queries with at most two ancillas, and the embedding of H in invariant SU(2) subspaces that the Babbush paper uses for its walk.",
    },
    {
      title: "Halving the cost of quantum addition",
      url: "https://arxiv.org/abs/1709.06648",
      publisher: "arXiv (C. Gidney), arXiv:1709.06648; Quantum 2, 74 (2018)",
      note: "Opened 29 December 2026. Checked the abstract’s temporary logical-AND construction, which uses four T gates to compute the AND of two qubits into an ancilla and zero T gates to erase it, the gate that unary iteration counts.",
    },
    {
      title: "Qubitization of Arbitrary Basis Quantum Chemistry Leveraging Sparsity and Low Rank Factorization",
      url: "https://arxiv.org/abs/1902.02134",
      publisher: "arXiv (D. W. Berry, C. Gidney, M. Motta, J. R. McClean, R. Babbush), arXiv:1902.02134; Quantum 3, 208 (2019)",
      note: "Opened 29 December 2026. Checked the abstract: extension of LCU methods from plane waves to arbitrary bases, qubitized walks using sparsity or low-rank factorisation, one variant at Õ(N^(3/2) λ) T complexity, and about 700 times less surface-code spacetime volume for FeMoco than prior quantum algorithms.",
    },
    {
      title: "Improved Fault-Tolerant Quantum Simulation of Condensed-Phase Correlated Electrons via Trotterization",
      url: "https://arxiv.org/pdf/1902.10673",
      publisher: "arXiv (I. D. Kivlichan, C. Gidney, D. W. Berry and others), arXiv:1902.10673; Quantum 4, 296 (2020)",
      note: "Opened 29 December 2026. Read the full text’s Tables 1 and 2: Hubbard 8×8, 10×10 and 16×16 and jellium rows at 0.5 per cent of the system energy and at absolute targets of τ/100 and 0.0016 Ha, including 8×8 at 5.0 × 10⁹ T, 4.2 × 10⁵ physical qubits and 130 h absolute, and 2.3 × 10⁷ or 9.9 × 10⁶ T relative.",
    },
    {
      title: "Even more efficient quantum computations of chemistry through tensor hypercontraction",
      url: "https://arxiv.org/abs/2011.03494",
      publisher: "arXiv (J. Lee, D. W. Berry, C. Gidney, W. J. Huggins, J. R. McClean, N. Wiebe, R. Babbush), arXiv:2011.03494; PRX Quantum 2, 030305 (2021)",
      note: "Opened 29 December 2026. Checked the abstract: Õ(N) Toffoli block encodings in an arbitrary basis via tensor hypercontraction, O(λ/ε) phase-estimation repetitions, and FeMoco on about four million physical qubits in under four days at 0.1 per cent gate error and 1 µs cycles.",
    },
    {
      title: "Early fault-tolerant simulations of the Hubbard model",
      url: "https://arxiv.org/abs/2012.09238",
      publisher: "arXiv (E. T. Campbell), arXiv:2012.09238; DOI 10.1088/2058-9565/ac3110",
      note: "Opened 29 December 2026. Checked the abstract: a 16-fold tighter error bound for split-operator FFFT Trotter steps, plaquette Trotterization for any lattice size, 5.5 to 9 times fewer non-Clifford gates than the best previous estimates for 8×8 and 16×16 lattices, and around one million Toffoli gates for a potentially useful instance.",
    },
    {
      title: "Hunting for quantum-classical crossover in condensed matter problems",
      url: "https://arxiv.org/abs/2210.14109",
      publisher: "arXiv (N. Yoshioka, T. Okubo, Y. Suzuki, Y. Koizumi, W. Mizukami), arXiv:2210.14109; DOI 10.1038/s41534-024-00839-4",
      note: "Opened 29 December 2026. Checked the abstract: tensor-network classical runtimes against logical-level quantum estimates for 2D Heisenberg and Fermi–Hubbard ground states, a crossover at hours of run time with a few hundred thousand physical qubits at p = 10⁻³, and the version dates (2022 preprint, 2024 version 3).",
    },
    {
      title: "Qubitized Hubbard Model (Qualtran documentation)",
      url: "https://qualtran.readthedocs.io/en/latest/bloqs/chemistry/hubbard_model/qubitization/hubbard_model.html",
      publisher: "Qualtran, Google Quantum AI open-source library documentation",
      note: "Opened 29 December 2026. Checked that the page implements PREPARE and SELECT for the 2D Hubbard model following Section V of arXiv 1805.03662, lists SelectHubbard at 10·N + log N T gates and PrepareHubbard at O(log N) T gates, and shows gate counts for a 4×4 example.",
    },
    {
      title: "Unary Iteration (Qualtran documentation)",
      url: "https://qualtran.readthedocs.io/en/latest/bloqs/multiplexers/unary_iteration.html",
      publisher: "Qualtran, Google Quantum AI open-source library documentation",
      note: "Opened 29 December 2026. Checked the description of unary iteration as a segment-tree sweep using L − 1 AND operations, and its correctness examples against the total-control circuit for 3 selection bits and for L = 4.",
    },
    {
      title: "Quantum algorithms for quantum chemistry and quantum materials science",
      url: "https://arxiv.org/abs/2001.03685",
      publisher: "arXiv (B. Bauer, S. Bravyi, M. Motta, G. K.-L. Chan), arXiv:2001.03685; Chemical Reviews (2020), DOI 10.1021/acs.chemrev.9b00829",
      note: "Opened 29 December 2026. Checked the abstract of this review: chemistry and materials problems in electronic structure, statistical mechanics and dynamics that are candidates for quantum advantage, and its survey of ground-state, dynamics and thermal-state algorithms.",
    },
  ],
};
