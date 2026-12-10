import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 10 Dec 2026.
export const qubo: DictionaryTerm = {
  slug: "qubo",
  term: "QUBO (Quadratic Unconstrained Binary Optimization)",
  shortDefinition: "An optimisation problem of the form: minimise y = xᵀQx over binary vectors x ∈ {0, 1}ⁿ, for a given square matrix Q. Many hard problems (max-cut, number partitioning, graph colouring, scheduling) can be written this way, often with penalty terms for constraints, and a QUBO converts directly into an Ising Hamiltonian, the input format of quantum annealers and QAOA.",
  category: "Algorithms",
  definition: "A QUBO problem asks for the binary vector x that minimises (or maximises) a quadratic function y = Σᵢ Qᵢᵢxᵢ + Σ_{i<j} 2Qᵢⱼxᵢxⱼ, written compactly as y = xᵀQx. Because xᵢ² = xᵢ for binary variables, linear terms fit on the diagonal of Q, so all the problem data sit in one matrix. 'Unconstrained' means there are no side conditions; constraints such as 'choose exactly one' are folded into the objective as penalty terms that are zero when the constraint holds and positive when it is broken. Glover, Kochenberger and Du's tutorial works through number partitioning, max-cut and many constrained problems this way, with a table of standard penalties: for x + y ≤ 1 add Pxy; for x + y = 1 add P(1 − x − y + 2xy). Lucas gave Ising formulations of all of Karp's 21 NP-complete problems, each needing at most a cubic number of spins in the problem size. Substituting xᵢ = (1 + sᵢ)/2 turns any QUBO into an Ising energy over spins sᵢ = ±1, which is the Hamiltonian a quantum annealer tries to find the ground state of, and the cost Hamiltonian in QAOA. Solving general QUBOs is NP-hard, so neither classical nor quantum methods are expected to solve every instance efficiently.",
  technicalDefinition: "QUBO: min_{x ∈ {0,1}ⁿ} xᵀQx with Q symmetric or upper triangular (Glover et al. convert between the two by qᵢⱼ ← qᵢⱼ + qⱼᵢ). With xᵢ = (1 + sᵢ)/2, xᵀQx = c + Σᵢ hᵢsᵢ + Σ_{i≠j} Jᵢⱼsᵢsⱼ where Jᵢⱼ = Qᵢⱼ/4, hᵢ = Σⱼ(Qᵢⱼ + Qⱼᵢ)/4 and c = Σᵢⱼ Qᵢⱼ/4 + Σᵢ Qᵢᵢ/4. Constraints Ax = b become a penalty P(Ax − b)ᵀ(Ax − b), which is quadratic in x. Max-cut on a graph G maximises Σ_{(i,j)∈E}(xᵢ + xⱼ − 2xᵢxⱼ). Number partitioning (Lucas, Eq. 6) minimises H = A(Σ nᵢsᵢ)², zero exactly when the two subsets have equal sums. The penalty weight P must exceed the largest gain any violation could produce; Lucas derives such bounds case by case, and Glover et al. note that an acceptable P is usually easy to choose in practice.",
  analogy: "A row of light switches, each on or off, where every switch and every pair of switches adds or subtracts points. You want the setting with the lowest score. Rules like 'exactly one of these three must be on' are added as heavy fines for breaking them.",
  useCases: [
    "Max-cut, graph colouring and other graph problems",
    "Scheduling, assignment and portfolio-selection problems with penalty constraints",
    "Input for quantum annealers, which minimise the equivalent Ising energy",
    "Cost Hamiltonians for QAOA and other variational optimisation algorithms",
  ],
  relatedTerms: [
    { slug: "ising-model", term: "Ising Model" },
    { slug: "quantum-annealing", term: "Quantum Annealing" },
    { slug: "qaoa", term: "QAOA" },
    { slug: "quantum-optimization", term: "Quantum Optimization" },
    { slug: "np-complete", term: "NP-Complete" },
    { slug: "ground-state", term: "Ground State" },
    { slug: "spin-glass", term: "Spin Glass" },
  ],
  misconceptions: [
    "Writing a problem as a QUBO does not make it easy. General QUBO is NP-hard; the formulation only puts it in a form many solvers accept.",
    "QUBO is not a quantum algorithm. It is a problem format; classical heuristics, exact solvers, annealers and QAOA can all attack it.",
    "'Unconstrained' does not mean the original problem had no constraints. They are moved into the objective as penalties.",
    "A larger penalty is not always better. If P is far larger than the objective's scale, the useful differences between feasible solutions become relatively tiny, which can hurt heuristic and hardware solvers.",
  ],
  comparison: [
    "QUBO vs Ising: identical problems in different variables, x ∈ {0, 1} versus s ∈ {−1, +1}, related by x = (1 + s)/2.",
    "QUBO vs integer linear programming: ILP keeps explicit linear constraints and linear objectives; QUBO has a quadratic objective and no explicit constraints.",
    "Penalty QUBO vs native constraints: penalties enlarge the matrix and need tuning; some solvers and QAOA variants can instead enforce constraints in the mixer.",
    "Dense vs sparse Q: hardware annealers have limited connectivity, so dense QUBOs need embedding with chains of physical qubits.",
  ],
  lastUpdated: "December 10, 2026",
  keyFacts: [
    { label: "Form", value: "min y = xᵀQx, x ∈ {0, 1}ⁿ" },
    { label: "To Ising", value: "xᵢ = (1 + sᵢ)/2 gives fields hᵢ, couplings Jᵢⱼ = Qᵢⱼ/4 and a constant" },
    { label: "Coverage", value: "Ising forms of all 21 of Karp's NP-complete problems, at most cubic in spins (Lucas)" },
    { label: "Penalty example", value: "x + y = 1  →  P(1 − x − y + 2xy) (Glover et al.)" },
    { label: "Search space", value: "2ⁿ assignments: 1.1 × 10¹⁵ at n = 50" },
  ],
  article: [
    {
      h: "A four-variable QUBO solved by hand and by computer",
      p: [
        "Glover et al.'s first example is: minimise y = −5x₁ − 3x₂ − 8x₃ − 6x₄ + 4x₁x₂ + 8x₁x₃ + 2x₂x₃ + 10x₃x₄. The linear coefficients go on the diagonal of Q, and each cross term is split equally between Qᵢⱼ and Qⱼᵢ, giving Q = [[−5, 2, 4, 0], [2, −3, 1, 0], [4, 1, −8, 5], [0, 0, 5, −6]].",
        "With only 16 assignments we enumerated them all in NumPy. The minimum is y = −11 at x = (1, 0, 0, 1), as the tutorial states. The next-best values are −10 and −9 (twice), so the landscape has several near-optimal states, which is typical and is what makes heuristic search harder as n grows.",
        "We also converted Q to Ising form with xᵢ = (1 + sᵢ)/2. The result had fields h = (0.5, 0, 1, −0.5), couplings J₁₂ = 0.5, J₁₃ = 1, J₂₃ = 0.25, J₃₄ = 1.25 (each counted for both orderings) and a constant −5; all 16 energies matched the QUBO values exactly.",
      ],
      formula: [
        "y = xᵀQx,  xᵢ ∈ {0, 1}",
        "xᵢ = (1 + sᵢ)/2  ⇒  y = c + Σ hᵢsᵢ + Σ_{i≠j} Jᵢⱼsᵢsⱼ",
        "Jᵢⱼ = Qᵢⱼ/4",
      ],
    },
    {
      h: "Encoding classic problems",
      p: [
        "Max-cut: split a graph's vertices into two sets to cut as many edges as possible. An edge (i, j) is cut when exactly one endpoint has x = 1, which xᵢ + xⱼ − 2xᵢxⱼ counts. Glover et al.'s five-vertex example with edges 1–2, 1–3, 2–4, 3–4, 3–5, 4–5 has optimum x = (0, 1, 1, 0, 0) with cut value 5; our brute-force search over 32 assignments agreed.",
        "Number partitioning: split numbers into two groups with equal sums. Lucas writes H = A(Σ nᵢsᵢ)², which is zero exactly when a perfect split exists. For Glover et al.'s set {25, 7, 13, 31, 42, 17, 21, 10}, total 166 (so c² = 27,556 in their QUBO), our search found perfect splits, for example {31, 42, 10} against the rest, each summing to 83; four spin assignments achieve zero, two partitions times the global spin flip.",
        "Constraints use penalties. Lucas's graph-colouring Hamiltonian adds A Σᵥ(1 − Σᵢ x_{v,i})², which is zero only if every vertex gets exactly one colour, plus A Σ_{edges} Σᵢ x_{u,i}x_{v,i}, which charges A for every edge whose ends share a colour. A ground-state energy of zero means a valid colouring exists.",
      ],
      table: {
        head: ["Problem", "Variables", "Objective or penalty"],
        rows: [
          ["Max-cut", "xᵢ = side of vertex i", "max Σ_{(i,j)∈E} (xᵢ + xⱼ − 2xᵢxⱼ)"],
          ["Number partitioning", "sᵢ = ±1 group", "min A(Σ nᵢsᵢ)²"],
          ["Graph colouring", "x_{v,i} = vertex v has colour i", "A Σᵥ(1 − Σᵢx_{v,i})² + A Σ_E Σᵢ x_{u,i}x_{v,i}"],
          ["x + y ≤ 1", "binary x, y", "Pxy"],
          ["x + y = 1", "binary x, y", "P(1 − x − y + 2xy)"],
        ],
        caption: "From Glover et al. (arXiv:1811.11538) and Lucas (arXiv:1302.5843), both opened 10 December 2026.",
      },
    },
    {
      h: "Why QUBO matters for quantum computing",
      p: [
        "Lucas's motivation was adiabatic quantum optimisation and quantum annealing: hardware that slowly turns a transverse field into an Ising Hamiltonian, hoping to end in its ground state. Any QUBO maps to such a Hamiltonian. The same Hamiltonian, as a diagonal operator, is the cost function in QAOA.",
        "The mapping is not free. Lucas notes the spin count can grow up to cubically with problem size for some problems, and physical annealers have sparse connectivity, so problems must also be embedded. Whether quantum methods beat strong classical heuristics on practical QUBOs remains an open question; the review by Abbas et al. on quantum optimisation discusses the state of that evidence.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Adding a 'choose exactly one' constraint",
      setup: "QuantumAtlas calculation. Minimise −3x₁ − 2x₂ subject to x₁ + x₂ = 1, using Glover et al.'s penalty P(1 − x₁ − x₂ + 2x₁x₂) with P = 10.",
      steps: [
        "x = (0, 0): objective 0, penalty 10, total 10.",
        "x = (1, 0): −3 + 0 = −3.",
        "x = (0, 1): −2 + 0 = −2.",
        "x = (1, 1): −5 + 10(1 − 2 + 2) = −5 + 10 = 5.",
      ],
      result: "The minimum −3 at (1, 0) is the constrained optimum. With P = 1 instead, (1, 1) would score −4 and win, so P must be large enough. QuantumAtlas calculation.",
    },
    {
      title: "Converting a two-variable QUBO to Ising",
      setup: "QuantumAtlas calculation for y = x₁ + x₂ − 2x₁x₂ (max-cut on a single edge, to be maximised).",
      steps: [
        "Substitute xᵢ = (1 + sᵢ)/2.",
        "x₁ + x₂ = 1 + (s₁ + s₂)/2.",
        "2x₁x₂ = (1 + s₁ + s₂ + s₁s₂)/2.",
        "y = 1/2 − s₁s₂/2: maximal (= 1) when s₁ = −s₂, the cut edge.",
      ],
      result: "Max-cut becomes an antiferromagnetic Ising coupling on every edge. QuantumAtlas calculation.",
    },
    {
      title: "How fast brute force fails",
      setup: "QuantumAtlas calculation: 2ⁿ assignments, assuming 10⁹ evaluations per second.",
      steps: [
        "n = 30: 1.1 × 10⁹, about 1 second.",
        "n = 50: 1.1 × 10¹⁵, about 13 days.",
        "n = 100: 1.3 × 10³⁰, about 4 × 10¹³ years.",
        "Practical solvers therefore use heuristics or branch-and-bound, not enumeration.",
      ],
      result: "Exhaustive search is only a check for tiny instances. QuantumAtlas calculation.",
    },
  ],
  practice: [
    {
      q: "Write the diagonal of Q for y = 3x₁ − 2x₂ + 4x₁x₂.",
      a: "Q₁₁ = 3, Q₂₂ = −2, with Q₁₂ = Q₂₁ = 2 for the cross term.",
    },
    {
      q: "What penalty enforces x + y ≤ 1?",
      a: "Pxy, which is positive only when both are 1.",
    },
    {
      q: "Why can linear terms go on the diagonal of Q?",
      a: "For binary x, xᵢ² = xᵢ, so a linear term cxᵢ equals cxᵢ².",
    },
    {
      q: "Can {3, 5, 8} be split into two equal-sum groups?",
      a: "Yes: {3, 5} and {8}, both 8, so Lucas's H = (Σnᵢsᵢ)² reaches 0.",
    },
    {
      q: "Using x = (1 + s)/2, what Ising coupling does a QUBO term 8x₁x₂ give?",
      a: "8/4 = 2 for s₁s₂ (plus field and constant terms).",
    },
  ],
  tryIt: [
    { label: "Dictionary: quantum annealing", href: "/dictionary/quantum-annealing" },
    { label: "Dictionary: QAOA", href: "/dictionary/qaoa" },
    { label: "Dictionary: NP-complete", href: "/dictionary/np-complete" },
  ],
  sources: [
    {
      label: "Glover, Kochenberger and Du, Quantum Bridge Analytics I: A Tutorial on Formulating and Using QUBO Models, arXiv:1811.11538",
      note: "arXiv abstract page and PDF opened 10 December 2026. QUBO definition, four-variable example, number partitioning and max-cut examples, penalty table.",
      href: "https://arxiv.org/abs/1811.11538",
    },
    {
      label: "Lucas, Ising formulations of many NP problems, arXiv:1302.5843",
      note: "arXiv abstract page and PDF opened 10 December 2026. Karp's 21 problems, cubic spin bound, number partitioning and graph colouring Hamiltonians, adiabatic motivation.",
      href: "https://arxiv.org/abs/1302.5843",
    },
    {
      label: "Abbas et al., Challenges and Opportunities in Quantum Optimization, arXiv:2312.02279",
      note: "arXiv abstract page and PDF opened 10 December 2026. Review of the evidence for quantum optimisation.",
      href: "https://arxiv.org/abs/2312.02279",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Brute-force checks of Glover et al.'s examples, QUBO-to-Ising conversion and penalty examples computed with NumPy on 10 December 2026.",
    },
  ],
};
