import type { Algorithm } from "../algorithmTypes";

export const quantumSemidefiniteProgrammingAlgorithm: Algorithm = {
  slug: "quantum-semidefinite-programming",
  name: "Quantum Algorithms for Semidefinite Programming",
  year: "2016 (arXiv, 18 September); 2017 (FOCS)",
  inventor: "Fernando G. S. L. Brandão and Krysta M. Svore; later improved by van Apeldoorn, Gilyén, Gribling and de Wolf, by Brandão, Kalev, Li, Lin, Svore and Wu, and by van Apeldoorn and Gilyén",
  category: "optimization",
  speedupType: "polynomial",
  difficulty: 5,
  summary: "Quantum SDP solvers run the classical matrix multiplicative weights method with the candidate solution held as a quantum Gibbs state, giving query costs that grow like √m and √n in the number of constraints m and the matrix size n, but with high powers of the precision. Quantum interior point methods instead speed up each Newton step; no version has beaten a classical solver on a real instance.",
  problem: "A semidefinite program (SDP) asks for a positive semidefinite n×n matrix X, one with no negative eigenvalues, that maximises the linear objective Tr(CX) subject to m linear constraints Tr(AⱼX) ≤ bⱼ. Brandão and Svore assume norms at most 1, at most s non-zero entries per row, an oracle returning the l-th non-zero entry of row k of Aⱼ, and bounds R and r on the sizes of the optimal primal and dual solutions. The goal is the optimal value to a stated error, or a description of a near-optimal X, not its n² entries.",
  howItWorks: "Scale X to trace 1 so that it is a density matrix ρ, guess a value α for the optimum, and ask whether some ρ meets every constraint with Tr(Cρ) ≥ α. Starting from the maximally mixed state, each round prepares the Gibbs state ρ = exp(ηH)/Tr exp(ηH), where H sums the constraint matrices chosen so far, estimates the expectation values Tr(Mⱼρ), and searches for a constraint broken by more than the tolerance, which is then added to H. Either a round finds none, and ρ is a near-feasible answer, or after a set number of rounds the chosen constraints certify that α is too high. A binary search over α finishes the job. Gibbs preparation costs about √n and the search about √m.",
  realWorldImpact: "None yet. No quantum SDP solver has been run on quantum hardware, and the proved query bounds carry powers of the error, such as (Rr/ε)⁸ in the 2017 bound of van Apeldoorn and co-authors, that outweigh the √(mn) saving at the accuracies classical solvers reach. The 2023 end-to-end estimate by Dalzell and co-authors for a quantum interior point method on a 100-asset portfolio problem came to about 8 million logical qubits and a T-depth near 2×10²⁴, for a problem the authors say a laptop solves in seconds.",
  relatedLearnSlug: "project-max-cut-with-qaoa",
  lastUpdated: "December 25, 2026",
  overview: [
    "Semidefinite programs generalise linear programs: the unknown is a symmetric matrix rather than a vector, and non-negative entries become non-negative eigenvalues. They supply the Goemans–Williamson relaxation of Max-Cut, bounds in control and polynomial optimisation, and many quantities in quantum information, such as the best probability of telling two states apart. Classical interior point methods already solve them in polynomial time with cost only logarithmic in the inverse error, so the quantum question is about polynomial speed-ups for very large instances.",
    "There are two quantum routes. The first, started by Fernando Brandão and Krysta Svore in 2016, prepares the iterate of the classical matrix multiplicative weights (MMW) method of Arora and Kale, which is already a normalised matrix exponential, as a quantum Gibbs state. Its cost grows with √n and √m but with large powers of the precision parameter. The second, the quantum interior point method (QIPM) of Iordanis Kerenidis and Anupam Prakash from 2018, keeps the Newton steps and replaces each linear-system solve with a quantum solver plus tomography. Both assume fast quantum access to the input matrices, and both have since met lower bounds, classical sampling algorithms and sobering resource estimates. This page works through a two-qubit SDP with the MMW loop, using numbers computed for the page, and collects the published bounds in one place.",
  ],

  history: [
    "Arora and Kale’s primal-dual approach, set out in Satyen Kale’s Princeton thesis of November 2007, solved SDPs by matrix multiplicative weights with the update W = exp(−ε Σ M) and iterate W/Tr W, which has the form of a thermal state. Brandão and Svore posted “Quantum Speed-ups for Semidefinite Programming” on 18 September 2016 (arXiv:1609.05537); its fifth version, of 24 September 2017, is the FOCS 2017 paper. It claimed a square-root speed-up in n and m and proved an Ω(√n + √m) lower bound for constant values of the other parameters.",
    "Van Apeldoorn, Gilyén, Gribling and de Wolf (May 2017, Quantum 2020) cut the error dependence to (Rr/ε)⁸ and proved that, once R and r may grow, any quantum LP or SDP solver needs Ω(mn) queries when m ≈ n. Brandão, Kalev, Li, Lin, Svore and Wu (October 2017, revised April 2019) split √(mn) into √m + √n and added a quantum state input model with a low-rank Gibbs sampler. Van Apeldoorn and Gilyén (April 2018, ICALP 2019) reached Õ((√m + √n γ) s γ⁴) with γ = Rr/ε.",
    "Kerenidis and Prakash posted their QIPM in August 2018; Augustino, Nannicini, Terlaky and Zuluaga (December 2021, Quantum 2023) found convergence gaps in it and gave an inexact-feasible QIPM with a proof. Chia, Li, Lin and Wang gave a classical sampling algorithm for low-rank SDPs in January 2019, and Dalzell and ten co-authors posted a full resource count for a QIPM in November 2022.",
  ],

  intuition: [
    "Matrix multiplicative weights plays a game against the constraints. The player holds a density matrix ρ, a probability distribution over directions. The adversary points at a constraint that ρ breaks, and the player tilts ρ towards directions where it holds by adding that constraint matrix to an exponent: ρ ∝ exp(η Σ chosen Mⱼ). A regret bound says that if broken constraints keep turning up for long enough, the chosen ones average to a matrix that is negative in every direction, which proves that no feasible ρ exists.",
    "Classically each round needs an n×n matrix exponential and m traces. On a quantum computer exp(ηH)/Tr exp(ηH) is a Gibbs state on log₂ n qubits, each trace is an expectation value, and finding a broken constraint among m is a search with a √m cost. The catch is the number of rounds, which grows like 1/δ² after every matrix has been rescaled to norm at most 1. Rescaling turns the solution-size bounds R and r into multipliers of the error, so costs come out as high powers of γ = Rr/ε, and the square-root saving in n and m has to beat them.",
  ],

  steps: [
    "Normalise so that ‖Aⱼ‖ ≤ 1 and ‖C‖ ≤ 1, bound the trace by R and divide by R. Write every condition as Tr(Mⱼρ) ≥ 0, with M₀ = C − αI for the objective.",
    "Pick a tolerance δ; here the step is η = δ/(2w), with w the largest norm of the Mⱼ, and the round budget is T = ⌈4w² ln n / δ²⌉.",
    "Prepare the Gibbs state ρ ∝ exp(ηH), starting from H = 0, the maximally mixed state.",
    "Estimate every Tr(Mⱼρ) and search for one below −δ; quantum versions use amplitude estimation inside search or minimum finding.",
    "If none is found, stop with a δ-feasible ρ. Otherwise add Mⱼ/w to H and return to step 3.",
    "If the budget runs out, the averaged chosen Mⱼ has a negative top eigenvalue: a dual certificate that α is too high.",
    "Binary search over α. Output the value and the list of chosen constraints, which rebuilds the final Gibbs state.",
  ],

  workedExample: [
    "Maximise ⟨C⟩ with C = (X⊗X + Z⊗Z)/2 over two-qubit density matrices, subject to ⟨Z⊗I⟩ ≥ 0.6 and ⟨I⊗X⟩ ≤ 0.2 (n = 4, m = 2). Without constraints the best value is 1, from a Bell state. The exact optimum, found for this page with SciPy primal and dual solvers and confirmed in closed form, is 0.9 at √0.8|00⟩ + √0.2|11⟩, with dual weights y = (0.375, 0); the second constraint is slack.",
    "With α = 0.85 and δ = 0.1 (w = 2, η = 0.025, budget 2,219 rounds) the loop starts from the maximally mixed state, where ⟨C⟩ = 0, and stops at round 236 with ⟨C⟩ = 0.7501 and ⟨Z⊗I⟩ = 0.5064, having added the objective 173 times and the first constraint 62 times. The final Gibbs state has fidelity 0.838 with the optimum.",
    "With δ = 0.02 (budget 55,452 rounds) thresholds up to 0.92 come back feasible and from 0.93 infeasible. At α = 0.93 the counts give dual weight 14,503/40,949 ≈ 0.354, which certifies an optimum of at most 0.9002. A binary search from [−1, 1] took 8 calls and 120,293 rounds to end on [0.9219, 0.9297], above 0.9 because answers may break constraints by up to δ. The deep sections give the trace and the code.",
  ],

  complexity: [
    { label: "Brandão–Svore 2017, sparse oracle", value: "Õ(√(nm) s² R³²/δ¹⁸) (their Corollary 5, with the Poulin–Wocjan Gibbs sampler; multiplicative error δ; assumes bⱼ ≥ 1)" },
    { label: "Van Apeldoorn et al. 2017/2020", value: "Õ(√(nm) s² (Rr/ε)⁸) queries for SDPs and Õ(√(nm) (Rr/ε)⁵) for LPs (additive error ε)" },
    { label: "Van Apeldoorn–Gilyén 2018/2019", value: "Õ((√m + √n·γ) s γ⁴) queries with γ = Rr/ε in the sparse model; Õ((√m + B^2.5 γ^3.5) B γ⁴) in the quantum state model" },
    { label: "Quantum lower bounds", value: "Ω(√n + √m) for constant s, R, r, ε (Brandão–Svore); Ω(mn) when m ≈ n and R, r grow with the instance (van Apeldoorn et al.)" },
    { label: "Classical MMW (Arora–Kale framework)", value: "Õ(nms γ⁴ + ns γ⁷), as stated by van Apeldoorn et al." },
    { label: "Best classical general solver cited", value: "Õ(m(m² + n^ω + mns)) with polylogarithmic dependence on R, r and 1/ε (Lee–Sidford–Wong, as cited by van Apeldoorn et al.); ω < 2.38" },
    { label: "Quantum interior point (Kerenidis–Prakash)", value: "Õ(n^2.5 ξ⁻² μ κ³ log(1/ε)), with κ bounding the condition numbers of the iterates and ξ the approximation error; Õ(√n) iterations" },
  ],
  hardwareNeeds: [
    "Fault-tolerant logical qubits. The Gibbs samplers and linear-system solvers are long coherent circuits that use Hamiltonian simulation and amplitude amplification.",
    "Fast quantum access to the data: a sparse-entry oracle for each Aⱼ, a QRAM holding the matrices, or the matrices supplied as quantum states. None exists at useful scale, and its cost is outside the query counts.",
    "For interior point methods, tomography of the Newton direction in every iteration. The 2023 portfolio estimate by Dalzell and co-authors counts about 6×10¹² separate quantum circuits for n = 100.",
    "A classical controller for the outer loops: the binary search over α, the round counter, and storage of the chosen constraint list or the classical Newton iterates.",
  ],
  applications: [
    "Quantum state learning: Brandão and co-authors’ solver outputs a circuit for a maximum-entropy Gibbs state matching m measured expectation values, with about √m times polylog(n) gates when the rank is polylogarithmic in n.",
    "Quantum information SDPs such as state discrimination and E-optimal design, where van Apeldoorn and Gilyén report beating classical lower bounds in some parameters while depending heavily on others.",
    "Combinatorial relaxations such as Max-Cut, where the analyses checked here find no automatic gain because R and r grow with the graph and Arora–Kale is already near-linear.",
    "Portfolio optimisation and other cone programs through QIPMs, the most fully costed case.",
  ],

  limitations: [
    "Precision: costs carry powers such as γ⁵ or γ⁸, so a ten-fold tighter tolerance multiplies the work by 10⁵ to 10⁸; classical interior point methods pay a logarithmic factor.",
    "Width: after rescaling every matrix to norm 1, R and r are large for many natural SDPs; van Apeldoorn and Gilyén state that for Max-Cut they grow linearly with n and m.",
    "Input model: the oracle or QRAM the query counts assume is neither built nor costed.",
    "Output: a Gibbs state or a constraint list, not the matrix; writing out an n×n solution takes order n² work.",
    "Interior point methods: Augustino and co-authors find their inexact-feasible QIPM better in n but worse in κ and 1/ε than classical methods, so no overall speed-up.",
    "Dequantization: Chia, Li, Lin and Wang solve low-rank SDPs classically in O(m·poly(log n, r, 1/ε)) with sampling access.",
  ],

  misconceptions: [
    "“Quantum computers make hard optimisation easy through SDPs.” The SDP is a polynomial-time relaxation. A faster SDP solver does not change the approximation ratio, such as 0.878 for Goemans–Williamson Max-Cut, and does not solve the underlying NP-hard problem.",
    "“The speed-up is quadratic.” It is quadratic in n and m only, and only while γ stays small. Van Apeldoorn and co-authors show families with growing R and r on which every quantum solver needs Ω(mn) queries when m ≈ n.",
    "“Brandão and Svore’s lower bound shows the algorithm is optimal.” Their Ω(√n + √m) bound holds for constant s, R, r and δ. It says nothing about whether the high powers of those parameters are needed.",
    "“The Gibbs state is the answer.” It describes a near-optimal X, useful only for expectation values or further samples.",
  ],
  howItCompares: [
    "Against classical interior point methods: these are polynomial in n and m but logarithmic in 1/ε. Quantum MMW solvers trade a √(mn) or √m + √n factor for polynomial dependence on 1/ε, so they can only help on huge instances at low accuracy.",
    "Against classical MMW: same round structure; the saving is per round, about √n for Gibbs preparation and √m for the search instead of a matrix exponential and m traces.",
    "Against QAOA for Max-Cut: QAOA attacks the combinatorial problem with low-depth guarantees below 0.878, while quantum SDP solvers inherit the Goemans–Williamson guarantee but give no clear speed-up there.",
    "Against HHL: QIPMs inherit its condition-number and read-out caveats and add tomography in every iteration.",
  ],

  whyItMatters: [
    "Quantum SDP solving is one of the few areas where the algorithms, lower bounds and classical competitors were all worked out within a few years, so it shows how a polynomial quantum speed-up is proposed, refined and bounded. The matching √m factor in upper and lower bounds is a clean result.",
    "It also produced tools used elsewhere, such as low-rank Gibbs samplers, quantum minimum finding over estimated values and a fast quantum OR lemma, and its resource estimates show why a claim of advantage in optimisation needs an end-to-end cost, not only a query count.",
  ],
  faq: [
    { q: "What does a quantum SDP solver actually output?", a: "An estimate of the optimal value plus the list of constraint matrices chosen in the multiplicative weights rounds. That list defines a Gibbs state that can be prepared again on demand; the n×n matrix itself is never written out." },
    { q: "Where do the √n and √m come from?", a: "√n from preparing the Gibbs state on log₂ n qubits with the amplitude-amplified Poulin–Wocjan sampler used by Brandão and Svore; √m from quantum search or minimum finding over the m estimated constraint values. Brandão and co-authors prove a matching Ω(√m) lower bound in their input model." },
    { q: "Does this speed up the Goemans–Williamson Max-Cut algorithm?", a: "Not in the analyses checked here. Brandão and co-authors say the polynomial 1/ε dependence makes direct use on Max-Cut unhelpful, and van Apeldoorn and Gilyén note that R and r grow linearly with the graph size, so γ = Rr/ε is large." },
    { q: "How do quantum MMW solvers differ from quantum interior point methods?", a: "MMW solvers take many cheap rounds with costs polynomial in 1/ε. Interior point methods take about √n Newton steps with cost logarithmic in 1/ε, but each step needs a quantum linear-system solve and tomography, which brings in condition numbers κ." },
    { q: "Has a quantum SDP solver been run on a quantum computer?", a: "Not the fault-tolerant algorithms on this page. A noisy-device variant by Bharti, Haug, Vedral and Kwek (2021) was evaluated numerically according to its abstract, and no hardware run showing an SDP speed-up was found." },
    { q: "How big would a useful instance be?", a: "Dalzell and co-authors’ 2023 count for a QIPM on 100-asset portfolio optimisation is about 8×10⁶ logical qubits, a T-depth near 2×10²⁴ and a T-count near 7×10²⁹. The depth alone would take about 63 million years at a billion T-layers per second." },
    { q: "Did dequantization end quantum SDP speed-ups?", a: "Partly. For low-rank constraints with sampling access, Chia, Li, Lin and Wang solve SDPs classically in O(m·poly(log n, r, 1/ε)), removing the exponential separation in n of the quantum state model, but not the √m-type gain in the sparse oracle model." },
  ],

  related: [
    "quantum-gibbs-sampling",
    "quantum-max-cut",
    "qaoa",
    "hhl-algorithm",
    "quantum-amplitude-estimation",
    "quantum-singular-value-transformation",
  ],
  lessonLinks: [
    { slug: "project-max-cut-with-qaoa", title: "Project: Max-Cut with QAOA" },
    { slug: "qaoa-quantum-approximate-optimization", title: "QAOA: The Quantum Approximate Optimization Algorithm, Explained with Max-Cut" },
    { slug: "density-matrices-mixed-states", title: "Density Matrices & Mixed States" },
    { slug: "quantum-amplitude-estimation-explained", title: "Quantum Amplitude Estimation: Measuring a Probability With Quadratically Fewer Samples" },
    { slug: "hhl-algorithm-explained", title: "The HHL Algorithm: Solving Linear Systems on a Quantum Computer, and the Fine Print" },
  ],
  termLinks: [
    { slug: "thermal-state", title: "Thermal State" },
    { slug: "density-matrix", title: "Density Matrix" },
    { slug: "dequantization", title: "Dequantization" },
    { slug: "block-encoding", title: "Block Encoding" },
    { slug: "quantum-optimization", title: "Quantum Optimization" },
  ],
};
