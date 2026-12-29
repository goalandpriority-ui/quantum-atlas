import type { DeepProfile } from "../deepTypes";

export const szegedyQuantumMarkovChainSpeedup2004Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "The spectral theorem stated carefully, half-angle included",
      body: [
        "Everything in the paper rests on one exact statement about two reflections. Let A be the span of the n vectors |ψₓ⟩ = |x⟩ ⊗ Σᵧ √P[x,y] |y⟩ and B the span of their mirror images |φᵧ⟩ = Σₓ √P[y,x] |x⟩ ⊗ |y⟩. Both families are orthonormal, because each row of P sums to 1. The overlaps between the two families are ⟨ψₓ|φᵧ⟩ = √(P[x,y]·P[y,x]), and those numbers form the discriminant matrix D. Theorem 1 of the preprint says that the walk µ = (2R − I)(2C − I), where C and R project onto A and B, is completely described by the eigenvalues of D.",
        "The description has three cases. An eigenvalue λ = 1 of D gives a vector lying in both A and B, which µ leaves fixed. An eigenvalue strictly between −1 and 1, written λ = cos θ with θ between 0 and π, gives a two-dimensional piece of the busy subspace A + B on which µ acts as a rotation with eigenvalues e^(+2iθ) and e^(−2iθ). Szegedy writes these as 2λ² − 1 ± 2iλ√(1 − λ²), which is the same thing, since cos 2θ = 2cos²θ − 1 and sin 2θ = 2 sin θ cos θ. On everything orthogonal to A + B, both reflections act as −I, so µ acts as +I.",
        "The factor of two in the exponent trips readers up. The angle θ belongs to D, the classical side; the walk’s eigenphase is 2θ, because µ is two reflections and each contributes θ. Magniez, Nayak, Roland and Santha keep the same convention and define the phase gap as Δ = 2θ for the smallest non-zero θ. A paper or slide that writes the walk eigenvalue as e^(iθ) with cos θ = λ is using a different normalisation, usually one reflection or a half-step, and its constants will differ by two.",
      ],
    },
    {
      heading: "Worked example: quantizing a four-state Metropolis chain",
      body: [
        "The site’s quantum PageRank page checks the eigenphase relation on an eight-page web graph whose chain is not reversible. Here we use a chain that is reversible but not symmetric, the case later papers care about, and we track every number. The target distribution is π = (0.1, 0.2, 0.3, 0.4) on four states in a row, 0 to 3. The Metropolis rule proposes a move left or right with probability 1/2 each, accepts it with probability min(1, π(new)/π(old)), and otherwise stays put. Proposals off the end are rejected.",
        "Step 1, the chain. Row by row, P = [[0.5, 0.5, 0, 0], [0.25, 0.25, 0.5, 0], [0, 1/3, 1/6, 0.5], [0, 0, 0.375, 0.625]]. For example, from state 1 a move to state 0 is accepted with probability 0.1/0.2 = 0.5, so P[1,0] = 0.5 × 0.5 = 0.25, and a move to state 2 is always accepted, so P[1,2] = 0.5. Each row sums to 1, P is not symmetric (P[0,1] = 0.5 but P[1,0] = 0.25), and π[x]P[x,y] = π[y]P[y,x] holds for every pair to machine precision, which is detailed balance.",
        "Step 2, the discriminant matrix. D[x,y] = √(P[x,y]·P[y,x]) gives off-diagonal entries √(0.5 × 0.25) = 0.3536, √(0.5 × 1/3) = 0.4082 and √(0.5 × 0.375) = 0.4330, with the diagonal of P unchanged. D is symmetric, and its eigenvalues equal those of P: 1, 0.7164, 0.1960 and −0.3708. That equality is a general fact for reversible chains, because D = diag(√π)·P·diag(1/√π).",
        "Step 3, the walk. With n = 4 the walk lives on 16 basis states |x, y⟩. We formed the 16 × 16 matrices C, R and µ, checked that µ is orthogonal, and found the busy subspace A + B has dimension 7 = 2n − 1, one less than 8 because the stationary vector Σ √(π[x]P[x,y]) |x, y⟩ lies in both A and B. That vector has norm 1 and µ leaves it fixed. The other 9 dimensions carry eigenvalue +1, so 10 of the 16 eigenvalues of µ equal 1.",
      ],
      table: {
        caption: "Eigenvalues of D for the four-state Metropolis chain and the eigenphases of µ that Theorem 1 predicts, against those found numerically (computed for this page, 29 December 2026)",
        headers: ["λ (eigenvalue of D)", "θ = arccos λ (rad)", "Predicted phases ±2θ (rad)", "Phases of µ found numerically (rad)"],
        rows: [
          ["1", "0", "0", "0 (once in the busy subspace)"],
          ["0.7164", "0.7721", "±1.5442 (±88.48°)", "±1.5442"],
          ["0.1960", "1.3735", "±2.7470 (±157.39°)", "±2.7470"],
          ["−0.3708", "1.9507", "±3.9014, which is ∓2.3818 after subtracting 2π", "±2.3818"],
        ],
      },
      code: {
        caption: "Building µ for the four-state chain and comparing its eigenphases with 2·arccos λ. Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3.",
        lines: [
          "import numpy as np",
          "pi = np.array([0.1, 0.2, 0.3, 0.4]); n = 4",
          "P = np.zeros((n, n))",
          "for x in range(n):                      # Metropolis chain on the path 0-1-2-3",
          "    for y in (x - 1, x + 1):",
          "        if 0 <= y < n: P[x, y] = 0.5 * min(1, pi[y] / pi[x])",
          "    P[x, x] = 1 - P[x].sum()",
          "A = np.zeros((n * n, n)); B = np.zeros((n * n, n))",
          "for x in range(n):",
          "    for y in range(n):",
          "        A[x * n + y, x] = np.sqrt(P[x, y])  # psi_x = |x> (x) sum_y sqrt(P[x,y]) |y>",
          "        B[x * n + y, y] = np.sqrt(P[y, x])  # phi_y = sum_x sqrt(P[y,x]) |x> (x) |y>",
          "I = np.eye(n * n)",
          "mu = (2 * B @ B.T - I) @ (2 * A @ A.T - I)  # product of the two reflections",
          "lam = np.sort(np.linalg.eigvalsh(np.sqrt(P * P.T)))[::-1]",
          "phases = np.angle(np.linalg.eigvals(mu))",
          "print('lambda of D:      ', np.round(lam, 4))",
          "print('2*arccos(lambda): ', np.round(2 * np.arccos(lam), 4))",
          "print('phases of mu > 0: ', np.round(np.sort(phases[phases > 1e-9]), 4))",
          "print('phases of mu < 0: ', np.round(np.sort(phases[phases < -1e-9]), 4))",
          "print('eigenvalue 1 count:', int(np.sum(np.abs(phases) < 1e-9)), 'of', n * n)",
        ],
      },
      after: [
        "The output was: lambda of D [1, 0.7164, 0.196, −0.3708]; 2·arccos(lambda) [0, 1.5442, 2.747, 3.9014]; positive phases of µ [1.5442, 2.3818, 2.747]; negative phases [−2.747, −2.3818, −1.5442]; eigenvalue 1 count 10 of 16. The negative eigenvalue −0.3708 shows up as phase 2.3818 because 3.9014 − 2π = −2.3818; on the unit circle those are the same point. A chain with negative eigenvalues near −1 would put walk eigenvalues near +1, which is one reason walk-search papers often make the chain lazy first.",
      ],
    },
    {
      heading: "Where the square root comes from: classical gap against phase gap",
      body: [
        "The second-largest eigenvalue of D is λ₂ = 1 − δ. The walk’s smallest non-zero eigenphase is then Δ = 2·arccos(1 − δ). Since cos x ≥ 1 − x²/2 for every x, arccos(1 − δ) ≥ √(2δ), so Δ ≥ 2√(2δ), and for small δ the two sides agree closely. A classical chain needs about 1/δ steps to mix; a quantum process whose slowest rotation has angle Δ needs about 1/Δ steps to tell that rotation apart from standing still. The ratio of the two is of order 1/√δ, and it grows without limit as δ shrinks.",
        "To see this without any search attached, we slowed the four-state chain down. The lazy chain P_a = (1 − a)I + aP stays put with probability 1 − a and otherwise moves as P does. Its gap is a times the gap of P, so each factor of ten in a cuts δ by ten. The table shows that the walk’s phase gap falls only by about √10 ≈ 3.16 each time.",
      ],
      table: {
        caption: "Classical spectral gap δ against the walk phase gap Δ = 2·arccos(1 − δ) for the lazy versions of the four-state chain (computed for this page; Δ was also read off the 16 × 16 walk matrix and agreed to all digits shown)",
        headers: ["Laziness a", "Gap δ", "Classical scale 1/δ", "Phase gap Δ (rad)", "Lower bound 2√(2δ)", "MNRS bound 2√δ", "Δ/δ"],
        rows: [
          ["1", "0.2836", "3.53", "1.5442", "1.5061", "1.0650", "5.45"],
          ["0.1", "0.02836", "35.27", "0.4774", "0.4763", "0.3368", "16.84"],
          ["0.01", "0.002836", "352.7", "0.15065", "0.15061", "0.1065", "53.13"],
          ["0.001", "0.0002836", "3,527", "0.047629", "0.047628", "0.03368", "168.0"],
          ["0.0001", "0.00002836", "35,267", "0.015061", "0.015061", "0.01065", "531.2"],
        ],
      },
      after: [
        "The last column is the advantage in the making: at δ ≈ 2.8 × 10⁻⁵ the phase gap is 531 times larger than the classical gap. Magniez and co-authors prove the weaker Δ ≥ 2√δ, from Δ ≥ 2√(1 − λ₂²); both bounds hold in every row. None of this is a speed-up yet. A large phase gap only says the walk’s stationary state is well separated from the rest of the spectrum. Szegedy’s argument turns that separation into detection by changing the walk when marked states are present.",
      ],
    },
    {
      heading: "From phase gap to detection: what trapping the marked states does",
      body: [
        "Detection compares two walks. The first is built from the original chain P and has the stationary vector u as an exact fixed point. The second is built from P′, in which every marked state maps to itself with probability 1. If nothing is marked the two walks are the same, and the algorithm’s control qubit returns to |0⟩ with certainty. That is why Theorem 2 has no error at all in the empty case.",
        "If marked states exist, the discriminant matrix of P′ splits into two blocks: the identity on marked states and P₁, the chain restricted to unmarked states, which is substochastic because probability leaks into the traps. Lemma 2 bounds every eigenvalue of P₁ by 1 − δε/2 in absolute value. By Theorem 1 every eigenphase that u touches outside the trapped block is then at least 2·arccos(1 − δε/2), which is at least √(δε). Starting from u, the modified walk has no slow direction to hide in, so within order 1/√(δε) steps µ′ᴷu must move a constant distance from u. The algorithm’s last Hadamard converts that distance into the probability ‖u − µ′ᴷu‖²/4 of reading 1 on the control qubit.",
        "The smallest case makes the scale concrete. In Section 14 the chain has two states, unmarked and marked, with the marked one reached with probability p. Theorem 1 gives walk eigenvalues 1 − 4p + 2p² ∓ 2i(1 − p)√(2p − p²), whose phase is 2·arccos(1 − p). We checked: for p = 0.01 the phase is 0.28308 rad, and for p = 0.0001 it is 0.028285 rad, both within 0.1% of 2√(2p). The phase divided by √p tends to 2√2 ≈ 2.83, so the walk needs order 1/√p steps where a classical sampler needs order 1/p, which is Grover’s quadratic saving written as a walk.",
      ],
    },
    {
      heading: "Running Theorem 2 on lazy hypercubes with one marked corner",
      body: [
        "To watch the full algorithm, we simulated it on the lazy random walk on the d-dimensional hypercube: from any corner, stay with probability 1/2, otherwise flip one of the d coordinates chosen uniformly. This chain is symmetric, as the preprint requires, with N = 2ᵈ states and gap δ = 1/d. One corner is marked, so ε = 1/N. We stored the walk state as an N × N array, applied the two reflections of µ′ directly, and recorded after each K both the probability of reading 1 on the control qubit and the paper’s full output probability, which also counts a measured marked element. Classically we computed the probability that a walk from a uniform start has hit the marked corner within K steps, and the exact mean hitting time by solving the linear system on unmarked states.",
      ],
      table: {
        caption: "Lazy hypercube, one marked corner: classical and quantum costs (computed for this page, 29 December 2026; quantum column is the first K at which the control qubit reads 1 with probability at least 0.25)",
        headers: ["d", "States N", "1/(δε)", "1/√(δε)", "Classical mean hitting time", "Classical steps to 25%", "Quantum steps to 25%", "Smallest walk phase vs √(δε)"],
        rows: [
          ["4", "16", "64", "8.0", "34.3", "8", "3", "0.4650 vs 0.1250"],
          ["6", "64", "384", "19.6", "151.7", "42", "5", "0.2274 vs 0.0510"],
          ["8", "256", "2,048", "45.3", "602.4", "171", "10", "0.1150 vs 0.0221"],
          ["10", "1,024", "10,240", "101.2", "2,343.8", "673", "18", "0.0584 vs 0.0099"],
        ],
      },
      after: [
        "Three things are visible. First, the classical cost grows about four-fold when N grows four-fold (171 to 673), while the quantum cost roughly doubles (10 to 18), the square-root pattern. Second, the paper’s bounds hold with room to spare: the smallest phase is 3.7 to 5.9 times √(δε), and on the 10-cube 1 − ρ(P₁) = 0.000426 against Lemma 2’s guaranteed δε/2 = 0.0000488. Third, 1/(δε) overstates the true classical cost by a factor of 4.4 on the 10-cube, because the hypercube’s mean hitting time stays between about 2.1N and 2.4N in these runs while 1/(δε) = dN. The √(δε) rule is a square root of the bound, not of the hitting time.",
        "We also ran Theorem 2 exactly as written, averaging over K drawn uniformly from 1 to ⌊1000/√(δε)⌋. For d = 4, 6 and 8 (K up to 8,000, 19,595 and 45,254) the average output probability was 0.572, 0.556 and 0.554, against the theorem’s guarantee of 1/1000. The constant in the theorem is a proof constant, not a forecast.",
      ],
    },
    {
      heading: "Element distinctness as a subset walk, with small numbers",
      body: [
        "The batch’s page on Ambainis’s algorithm covers the problem in full, so here we only show how Szegedy’s rule produces its cost. The chain lives on k-element subsets of N input positions; one step swaps one element in and one out. Szegedy gives the gap of this Johnson-graph walk as δ = N/(k(N − k)), which exceeds 1/k. A subset is marked if it contains both positions of a colliding pair, so with one such pair ε = k(k − 1)/(N(N − 1)).",
        "Take N = 4,096 and k = 256 = N^(2/3). Then δ = 1/240 ≈ 0.00417 and ε ≈ 0.00389, so 1/√(δε) ≈ 248 walk steps. Set-up reads the 256 starting values, and each step reads a constant number of new ones, so both parts are of order N^(2/3) = 256 queries. The classical walk bound for the same chain is 1/(δε) ≈ 61,666 steps, worse than reading all 4,096 inputs. The saving in Szegedy’s rule is relative to the classical walk, not to the best classical algorithm, and choosing k to balance set-up against walking is what lands the exponent at 2/3.",
      ],
    },
    {
      heading: "What later papers kept, changed and finished",
      body: [
        "The walk operator has stayed essentially unchanged; what changed is what is done with it and which chains it accepts. The table lists the follow-ups opened for this page, in order, with each paper’s own description of its advance.",
      ],
      table: {
        caption: "Selected work building on Szegedy’s walk, as described on the pages opened 29 December 2026",
        headers: ["Year", "Authors", "Change relative to Szegedy 2004", "Status"],
        rows: [
          ["2006", "Magniez, Nayak, Roland, Santha", "Finds a marked element; reversible chains; cost S + (1/√ε)((1/√δ)U + C) via phase estimation and amplitude amplification", "Theorem, published with DOI 10.1137/090745854"],
          ["2008", "Wocjan, Abeyesinghe", "Uses Szegedy walk operators to prepare coherent stationary states of reversible chains", "Theorem; running time depends on gap, number of chains and overlaps"],
          ["2010", "Krovi, Magniez, Ozols, Roland", "Finds a single marked vertex on any graph in the square root of the classical hitting time; extended hitting time for several", "Theorem; non-state-transitive walks allowed"],
          ["2017", "Loke, Wang", "Efficient circuits for Szegedy walks on chains with a column symmetry, dense ones included", "Circuit constructions, no hardware run"],
          ["2019", "Ambainis, Gilyén, Jeffery, Kokainis", "Finds a marked vertex for any graph and any marked set, quadratically faster than the classical walk up to a log factor", "Theorem"],
          ["2019", "Apers, Gilyén, Jeffery", "Unifies the hitting-time, MNRS and electric network frameworks; uses quantum fast-forwarding", "Theorem"],
          ["2026", "Claudon, Ramos-Calderer, Piquemal", "Szegedy quantization of a two-state chain run on Quantinuum H2 and Helios", "Preprint; authors’ reported counts"],
        ],
      },
      after: [
        "The 2026 run is a check that the encoding works, not a test of the √(δε) rule. Claudon and co-authors report that the Szegedy state preparation succeeded 4,809 times on H2-1 and 5,002 times on Helios out of 10,000 shots each, against an ideal 50%, and quote an overall rate of 49.3%. The per-device rates are 48.1% and 50.0%; the paper does not say how 49.3% was combined. A two-state chain can be simulated by hand, so no advantage is claimed.",
        "Qiang, Ma and Song’s 2024 review of quantum walk computing places these algorithms among a wider set of walk models, implementations and applications, and lists open challenges for running walks on noisy hardware.",
      ],
    },
    {
      heading: "Common misreadings of the √(δε) rule",
      body: [
        "Because the rule is short, it is often quoted more broadly than the preprint proves. The list sets the statement against the most frequent stretches.",
      ],
      bullets: [
        "“Quantum walks find marked items √(δε) times faster.” The preprint detects. Finding came from MNRS’s phase-estimation method, and finding at the square root of the hitting time from the 2010 and 2019 papers.",
        "“Any Markov chain algorithm gets a quadratic speed-up.” The guarantee is for symmetric chains in the preprint, reversible chains in MNRS. Non-reversible chains need a singular value gap, which can be much smaller than the eigenvalue gap.",
        "“Monte Carlo sampling is quadratically faster.” Detecting marked states is not sampling. Sampling results came later, with their own conditions, and the coherent stationary state they prepare is not the same as drawing many independent samples.",
        "“The quantum algorithm beats the best classical algorithm.” It beats the classical walk. In the element distinctness example above, the classical walk bound is far worse than simply reading the input.",
        "“The walk eigenphase is arccos λ.” It is 2·arccos λ in Szegedy’s and MNRS’s convention, because µ is a product of two reflections.",
        "“The cost is one step per walk step on hardware.” Each step requires preparing Σᵧ √P[x,y]|y⟩ coherently, which can be expensive unless the chain has structure.",
      ],
    },
    {
      heading: "Questions the paper left open, and where they stand",
      body: [
        "The preprint’s own gap, detection versus finding, is now closed for reversible chains: Ambainis, Gilyén, Jeffery and Kokainis find a marked vertex for any marked set, up to a logarithmic factor, and Apers, Gilyén and Jeffery fold that into a unified framework. Whether the log factor can be removed in general is, on the pages opened for this entry, not settled.",
        "A second question is cost per step. The query model hides the price of the state preparation inside ℘₁. Loke and Wang show that some families of chains have cheap circuits, but for a chain such as the Metropolis rule of a large physical system, the step itself may dominate. Any end-to-end claim of advantage for walk-based sampling or search needs that cost counted, and no such accounting with error correction appears in the sources used here.",
        "A third is what happens for non-reversible chains, where the discriminant matrix is no longer similar to P and the singular value gap replaces the eigenvalue gap. The site’s quantum PageRank page shows such a walk on a directed graph, where the Szegedy walk has no stationary component at all. Results there are much less clean than the √(δε) rule.",
      ],
    },
  ],
  refs: [
    { title: "Spectra of Quantized Walks and a √δε rule", url: "https://arxiv.org/abs/quant-ph/0401053", publisher: "arXiv quant-ph/0401053 (M. Szegedy), 2004", note: "Opened 29 December 2026. Checked the title, sole author, submission date of 10 January 2004 (v1 only) and the abstract (℘₀, ℘₁, ℘₂ costs, classical 1/(δε) against quantum 1/√(δε)). The full text at arxiv.org/pdf/quant-ph/0401053 was also opened that day: checked the Rutgers affiliation, acknowledgements, the 14 section titles, Definitions 1 and 2, Theorem 1, Lemmas 1 to 3, Inequality 18, Theorem 2 with its 1/1000 constant and the range of K, the classical cost with K = 1000/(δε), Theorems 3 and 4, Corollary 1 and the Section 14 two-state example." },
    { title: "Quantum Speed-up of Markov Chain Based Algorithms (QIP 2005 talk abstract)", url: "https://web.mit.edu/qip2005/talks/abs-szegedy.html", publisher: "QIP 2005, MIT", note: "Opened 29 December 2026. Checked the conference title of the work, the quadratic speed-up for ergodic symmetric chains, the list of generalised results (Grover, Ambainis’s element distinctness, Ambainis, Kempe and Rivosh on the torus) and the statement about escape times and the transition matrix with marked rows and columns removed." },
    { title: "Search via Quantum Walk", url: "https://arxiv.org/abs/quant-ph/0608026", publisher: "arXiv quant-ph/0608026 (F. Magniez, A. Nayak, J. Roland, M. Santha), 2006", note: "Opened 29 December 2026. Checked authors, submission date 2 August 2006, DOI 10.1137/090745854 and abstract. The full text at arxiv.org/pdf/quant-ph/0608026 was also opened that day: checked Theorem 3 and its cost S + (1/√ε)((1/√δ)U + C), Proposition 1 for the classical cost, the phase gap bound Δ ≥ 2√δ, the treatment of reversible and non-reversible chains, the statement that a Szegedy-style algorithm only detects, and the citation of Szegedy’s FOCS 2004 paper as pages 32–41." },
    { title: "Quantum walks can find a marked element on any graph", url: "https://arxiv.org/abs/1002.2419", publisher: "arXiv 1002.2419 (H. Krovi, F. Magniez, M. Ozols, J. Roland), 2010", note: "Opened 29 December 2026. Checked authors, submission date 11 February 2010, DOI 10.1007/s00453-015-9979-8 and the abstract: quadratic speed-up over the classical hitting time for one marked vertex, the extended hitting time for several, and interpolation between a walk and its absorbing version." },
    { title: "Quadratic speedup for finding marked vertices by quantum walks", url: "https://arxiv.org/abs/1903.07493", publisher: "arXiv 1903.07493 (A. Ambainis, A. Gilyén, S. Jeffery, M. Kokainis), 2019", note: "Opened 29 December 2026. Checked authors, date 18 March 2019 and the abstract: Szegedy’s detection result, the earlier restriction of finding to one marked vertex or special graphs, and the new result for any graph and marked set up to a log factor." },
    { title: "A Unified Framework of Quantum Walk Search", url: "https://arxiv.org/abs/1912.04233", publisher: "arXiv 1912.04233 (S. Apers, A. Gilyén, S. Jeffery), 2019", note: "Opened 29 December 2026. Checked authors, date 9 December 2019 and the abstract: unification of the hitting-time, electric network and MNRS frameworks, finding in the electric network setting, and the use of quantum fast-forwarding." },
    { title: "Speed-up via Quantum Sampling", url: "https://arxiv.org/abs/0804.4259", publisher: "arXiv 0804.4259 (P. Wocjan, A. Abeyesinghe), 2008", note: "Opened 29 December 2026. Checked authors, dates and DOI 10.1103/PhysRevA.78.042336 on the abstract page. The full text at arxiv.org/pdf/0804.4259 was also opened that day: checked that the method uses Szegedy’s walk operators W(P) = R_B·R_A, the phase gap bound Δ ≥ 2√δ, Theorem 2’s running time and the comparison with the Ω(1/δ) adiabatic method." },
    { title: "Efficient quantum circuits for Szegedy quantum walks", url: "https://arxiv.org/abs/1609.00173", publisher: "arXiv 1609.00173 (T. Loke, J. B. Wang), 2016", note: "Opened 29 December 2026. Checked authors, date 1 September 2016, DOI 10.1016/j.aop.2017.04.006 and the abstract: circuits for chains whose transition-matrix columns share a symmetry, with cyclic, complete bipartite and tensor-product examples and an application to quantum PageRank." },
    { title: "Experimental Realization of the Markov Chain Monte Carlo Algorithm on a Quantum Computer", url: "https://arxiv.org/abs/2603.08395", publisher: "arXiv 2603.08395 (B. Claudon, S. Ramos-Calderer, J.-P. Piquemal), 2026 preprint", note: "Opened 29 December 2026. Checked authors, dates and abstract (Quantinuum H2 and Helios, Iceberg error detection). The full text at arxiv.org/pdf/2603.08395 was also opened that day: checked the use of Szegedy’s quantization for a two-state chain, the 49.3% post-selection rate against an ideal 50%, and the counts 4,809 (H2-1) and 5,002 (Helios) out of 10,000 shots." },
    { title: "Review on Quantum Walk Computing: Theory, Implementation, and Application", url: "https://arxiv.org/abs/2404.04178", publisher: "arXiv 2404.04178 (X. Qiang, S. Ma, H. Song), Intelligent Computing 3, 0097 (2024)", note: "Opened 29 December 2026. Checked authors, date 5 April 2024, the journal reference and the abstract: a review of quantum walk theory, physical implementations and applications, with a closing discussion of open challenges." },
  ],
};
