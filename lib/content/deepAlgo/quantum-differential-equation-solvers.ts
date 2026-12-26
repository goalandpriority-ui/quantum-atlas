import type { DeepProfile } from "../deepTypes";

export const quantumDifferentialEquationSolvers: DeepProfile = {
  checkedOn: "December 26, 2026",
  sections: [
    {
      heading: "From dx/dt = Ax + b to one large linear system: Berry’s history state",
      body: [
        "Berry’s 2010 paper (revised January 2014) treats dx/dt = A(t)x(t) + b(t) with A a sparse N×N matrix, and notes that higher-order equations reduce to this first-order form. Its construction is the template for the linear-system family. Choose time points t₀, t₁, …, and stack the unknown vectors into one long vector with a clock label, |ψ⟩ = Σⱼ |tⱼ⟩|xⱼ⟩. The first block row of the big system says x₀ = x_in. Each later block row encodes one step of a linear multistep method (started with Euler steps). Final rows hold the solution constant over a second interval of equal length, so that about half of the time slots carry copies of the final answer. A quantum linear-systems algorithm (HHL in 2010) prepares |ψ⟩, and measuring the clock in the constant window returns the final-time state with constant probability.",
        "The paper’s conditions matter for what follows. A must be diagonalisable, A = VDV⁻¹, with every eigenvalue in a wedge |arg(−λ)| ≤ α of the left half-plane, the multistep method must be A(α)-stable, and the solution must not grow much over the interval. The encoded system then has condition number κ = O(N_t κ_V), where N_t is the number of time steps and κ_V = ‖V‖‖V⁻¹‖. With a method of order p, N_t = O((Δt)^(1+1/p)/ε^(1/p)), and the paper’s main theorem gives a cost polylogarithmic in N and close to (‖A‖Δt)² in the evolution time, with polynomial dependence on 1/ε.",
        "Berry, Childs, Ostrander and Wang (2017) kept the history-state idea but replaced the multistep update with a truncated Taylor series of e^(Ah), applied over m steps of size h = T/m, and replaced HHL with a high-precision solver. Their main theorem counts O(κ_V s g T‖A‖ · poly(log(κ_V s g β T‖A‖/ε))) queries, where s is the sparsity, g = max over t of ‖x(t)‖/‖x(T)‖ and β = (‖x_in‖ + T‖b‖)/‖x(T)‖. With p = m idle steps, they show the padded blocks are found with probability at least about 1/(78g²), and O(g) rounds of amplitude amplification make success likely. Their full text notes that the Taylor approach needs no extra stability condition, unlike finite-difference or multistep updates, and leaves time-dependent coefficients open.",
      ],
      bullets: [
        "What both papers output: a state close to x(T)/‖x(T)‖, not the vector x(T). Berry’s abstract says only that global features of the solution can be extracted.",
        "Why g appears: if the solution decays a lot, the final state has tiny amplitude in the history state, and post-selecting on it would be like post-selecting on an exponentially rare event, which the 2017 paper calls implausible.",
        "What the site covers elsewhere: the linear solver itself is on the HHL page; block encodings and the Taylor-series LCU circuit are on the LCU page.",
      ],
    },
    {
      heading: "Worked example: the heat equation on 16 grid points, traced",
      body: [
        "This example was computed for this page with NumPy 2.5.3 and SciPy 1.18.1 (script check.py). It uses the simplest discretisation that shows every cost in the history-state method. The equation is u_t = u_xx on 0 < x < 1 with u = 0 at both ends, initial profile u(x, 0) = sin(πx) + 0.5 sin(5πx) and final time T = 0.05. The exact solution is e^(−π²t) sin(πx) + 0.5 e^(−25π²t) sin(5πx), so at T the first mode keeps a factor 0.6105 and the fifth a factor 4.39 × 10⁻⁶.",
        "On N interior points the second difference gives the matrix L = (1/h²) tridiag(1, −2, 1) with h = 1/(N + 1). Forward Euler uses the step matrix S = I + ΔtL. The step count is M = ⌈4T(N + 1)²⌉ and Δt = T/M, which keeps Δt/h² at or below 0.25, half the stability limit. The history system has block rows x₀ = u(0) and x_{j+1} − S xⱼ = 0, optionally followed by p idle rows x_{j+1} − xⱼ = 0.",
      ],
      table: {
        caption: "QuantumAtlas computation, 26 December 2026: forward-Euler history state for N = 16, T = 0.05. Numbers chosen as an illustration.",
        headers: ["Step", "Quantity", "Value"],
        rows: [
          ["1. Grid", "h, unknowns, qubits for one time slice", "1/17 ≈ 0.0588; 16 values; 4 qubits"],
          ["2. Time step", "M, Δt, Δt/h²", "58; 8.62 × 10⁻⁴; 0.249"],
          ["3. Step matrix", "Eigenvalues of S = I + ΔtL", "between 0.0119 and 0.9915, so ‖S‖ < 1 (stable)"],
          ["4. History system", "Rows, condition number κ", "59 × 16 = 944 rows (10 qubits); κ = 62.3"],
          ["5. Norms", "‖u(0)‖², ‖u(T)‖², whole history", "10.625; 3.1636; 324.95"],
          ["6. Final-time chance", "Probability the clock reads t = T", "3.1636/324.95 ≈ 0.0097"],
          ["7. Padding p = 58", "Rows, κ, chance of a final-time block", "1,872 rows (11 qubits); κ = 125.4; 0.3671"],
          ["8. Amplification", "Rounds for constant success", "about 1 with padding, about 7 to 8 without"],
          ["9. Accuracy", "Largest error against the exact solution", "4.2 × 10⁻⁴"],
          ["10. Output state", "First four normalised amplitudes", "0.0630, 0.1239, 0.1806, 0.2311"],
        ],
      },
      after: [
        "Three costs are visible. The decay ratio q = ‖u(0)‖/‖u(T)‖ = 1.833 is mild here, and the 2017 bound 1/(78g²) with g = q gives only 0.0038, far below the 0.3671 actually achieved: the bound is a worst case. Padding doubles κ, from 62.3 to 125.4, in exchange for a 38-fold higher chance of landing on the answer. And the discrete grid already distorts the fast mode: its eigenvalue is −229.68 against the continuum value −25π² ≈ −246.74, while the slow mode’s −9.8415 is close to −π² ≈ −9.8696.",
      ],
    },
    {
      heading: "Why grid refinement eats the speedup: κ against N",
      body: [
        "The algorithm’s cost is roughly κ times logarithmic factors, so the key question is how κ grows when the grid is refined. For explicit Euler the stable step count grows like (N + 1)², and κ follows the step count. The table repeats the computation for N = 8 to 64; the 64-point system has 54,144 rows, and its smallest singular value was found with a sparse shift-invert solver.",
      ],
      table: {
        caption: "QuantumAtlas computation (SciPy sparse SVD), unpadded history system, T = 0.05. The last three columns are an illustration with no constant factors: classical cost taken as 5NM operations for Euler stepping, quantum cost as κ log₂(1/ε) solver queries at ε = 10⁻³.",
        headers: ["N", "Steps M", "Rows", "κ", "κ/M", "Classical ~5NM", "Quantum ~κ log₂(1/ε)", "Ratio"],
        rows: [
          ["8", "17", "144", "19.1", "1.12", "680", "190", "3.6"],
          ["16", "58", "944", "62.3", "1.07", "4,640", "621", "7.5"],
          ["32", "218", "7,008", "230.9", "1.06", "34,880", "2,301", "15.2"],
          ["64", "845", "54,144", "891.3", "1.05", "270,400", "8,882", "30.4"],
        ],
      },
      after: [
        "κ grows by factors of 3.26, 3.71 and 3.86 per doubling of N, approaching 4. The ratio of the two illustrative costs therefore grows only in proportion to N: a polynomial gain, before counting the gates inside each query, the factor q, the padding and the readout. Montanaro and Pallister found the same structure for finite elements, where κ = O(N^(2/d)) in d dimensions.",
        "The classical column is also not the best classical method. The sine transform diagonalises this Dirichlet Laplacian, so the exact semi-discrete solution at T costs about N log N operations with no time stepping at all; the check script confirms that this route agrees with the matrix exponential to 5 × 10⁻¹⁵. For this 1-D problem the quantum algorithm has nothing to offer.",
        "Higher dimension changes the arithmetic. On an n × n × n grid with Δt = h²/12, the step count is M = 12T(n + 1)², about 9,985 for n = 128, while the grid holds 2.1 × 10⁶ points. Taking κ ≈ M, Euler stepping costs about 7n³M ≈ 1.5 × 10¹¹ operations against about 10⁵ quantum queries, a ratio near 1.5 × 10⁶ that grows like n³. This is the regime where the literature expects any real gain, and it is still a polynomial one.",
      ],
    },
    {
      heading: "The readout problem: what can be learned from the solution state",
      body: [
        "Every method on this page ends with the solution held as amplitudes. In the N = 16 example the normalised state has 16 amplitudes, and one run of the algorithm followed by a measurement in the grid basis reports a single grid index, chosen with probability equal to that amplitude squared. Nothing more comes out of one run. The useful outputs are therefore averages: the share of the squared norm in a region, the overlap with a known profile (by a swap test or a controlled preparation of that profile), or the expectation of a sparse observable such as a discrete energy.",
        "For the example, the share of ‖u(T)‖² on the four grid points with x < 0.25 is 0.1053. Estimating a probability P near 0.1 by sampling needs about P(1 − P)/δ² runs for additive error δ; amplitude estimation, covered on the site’s amplitude estimation page, needs about π/δ runs but deeper circuits.",
      ],
      bullets: [
        "δ = 10⁻²: about 900 runs by sampling, about 314 with amplitude estimation.",
        "δ = 10⁻³: about 90,000 runs by sampling, about 3,142 with amplitude estimation.",
        "δ = 10⁻⁴: about 9 × 10⁶ runs by sampling, about 31,416 with amplitude estimation.",
        "Each run includes the whole linear solve and the post-selection, so these counts multiply the κ-dependent cost of the previous section.",
        "Signs are invisible to grid-basis measurement, and writing out all N values needs at least N runs; a full classical solution vector is never the right target.",
      ],
      after: [
        "Montanaro and Pallister make this point the centre of their comparison: they compare quantum and classical algorithms for the same task, approximating a linear functional ⟨r, u⟩ of the solution to accuracy ε‖r‖, and show that the quantum dependence on that accuracy is what limits the speedup in fixed dimension.",
      ],
    },
    {
      heading: "Nonlinear equations: Carleman embedding and the R < 1 condition",
      body: [
        "Liu, Kolden, Krovi, Loureiro, Trivisa and Childs (posted November 2020, published in PNAS) study du/dt = F₂ u⊗u + F₁ u + F₀(t) in n dimensions, with F₁ diagonalisable and all its eigenvalues having negative real part. Their key number is R = (‖u_in‖‖F₂‖ + ‖F₀‖/‖u_in‖)/|Re λ₁|, where λ₁ is the eigenvalue of F₁ with the largest real part; they describe it as similar to a Reynolds number when F₀ = 0. Carleman linearisation introduces variables y₁ = u, y₂ = u⊗u, y₃ = u⊗u⊗u and so on, whose equations are linear but couple each level to the next, and truncates at level N. Their Theorem 1 assumes R < 1 and ‖F₀‖ ≤ ‖F₂‖ and prepares a state close to u(T)/‖u(T)‖ with s T² q · poly(log T, log n, log(1/ε))/ε queries, where q = ‖u_in‖/‖u(T)‖. Their Theorem 2 shows that for R ≥ √2 some instances need time exponential in T for any quantum algorithm; the range 1 ≤ R < √2 is left open.",
        "The smallest test is a scalar equation du/dt = −u + u², for which R = u(0) and the exact solution u(t) = u₀e^(−t)/(1 − u₀(1 − e^(−t))) blows up at t* = −ln(1 − 1/u₀) when u₀ > 1. Carleman variables yₖ = uᵏ obey dyₖ/dt = −k yₖ + k yₖ₊₁. The check script solves the truncated system exactly with a matrix exponential and finds that the truncated answer equals the first N terms of the series u₀e^(−t) Σ rᵏ with r = u₀(1 − e^(−t)), so the error is u₀e^(−t) r^N/(1 − r) whenever r < 1. For the homogeneous case Liu et al. bound the error by ‖u_in‖ R^N (1 − e^(Re λ₁ t))^N, which here reads u₀ · u₀^N (1 − e^(−t))^N.",
      ],
      table: {
        caption: "QuantumAtlas computation: absolute error of the Carleman solution truncated at level N, du/dt = −u + u². For R = 1.5 the true solution blows up at t* ≈ 1.099.",
        headers: ["R = u(0)", "T", "N = 1", "N = 2", "N = 4", "N = 8", "N = 16"],
        rows: [
          ["0.5", "5.0", "3.32 × 10⁻³", "1.65 × 10⁻³", "4.07 × 10⁻⁴", "2.48 × 10⁻⁵", "9.17 × 10⁻⁸"],
          ["0.9", "5.0", "5.11 × 10⁻²", "4.57 × 10⁻²", "3.65 × 10⁻²", "2.33 × 10⁻²", "9.51 × 10⁻³"],
          ["1.5", "0.5", "1.31", "0.773", "0.269", "3.27 × 10⁻²", "4.81 × 10⁻⁴"],
          ["1.5", "1.0", "10.1", "9.57", "8.61", "6.96", "4.55"],
          ["1.5", "1.5", "2.36", "2.75", "3.73", "6.89", "23.4"],
        ],
      },
      code: {
        caption: "Run on 26 December 2026 with Python 3.13, NumPy 2.5.3 and SciPy 1.18.1 (carleman_listing.py).",
        lines: [
          "import numpy as np",
          "from scipy.linalg import expm",
          "",
          "def carleman(u0, t, N):  # du/dt = -u + u^2, truncated at y_N = u^N",
          "    A = np.diag([-k for k in range(1, N + 1)]).astype(float)",
          "    A += np.diag([float(k) for k in range(1, N)], 1)",
          "    y0 = np.array([u0**k for k in range(1, N + 1)])",
          "    return (expm(A * t) @ y0)[0]",
          "",
          "def exact(u0, t):",
          "    return u0 * np.exp(-t) / (1 - u0 * (1 - np.exp(-t)))",
          "",
          "for u0, t in [(0.5, 5.0), (1.5, 1.5)]:",
          "    errs = [abs(carleman(u0, t, N) - exact(u0, t)) for N in (2, 8, 16)]",
          "    print(f'R={u0} T={t}:', ' '.join(f'{e:.2e}' for e in errs))",
        ],
      },
      after: [
        "Output of that run: “R=0.5 T=5.0: 1.65e-03 2.48e-05 9.17e-08” and “R=1.5 T=1.5: 2.75e+00 6.88e+00 2.34e+01”. With R = 0.5 every doubling of N roughly squares the error, and the Liu et al. bound (2.48 × 10⁻¹ down to 6.85 × 10⁻⁶) holds with room to spare. With R = 0.9 convergence is slow. With R = 1.5 the truncation converges early in time, crawls near the blow-up and diverges after it; at T = 1.5 the formula value −2.02 has no physical meaning because the true solution has already blown up.",
        "Truncation also inflates the problem. With n = 16 unknowns, as in Liu et al.’s Burgers test, the Carleman system has 16, 272, 4,368 and 69,904 variables at levels 1 to 4, or 4, 9, 13 and 17 qubits. That test, a forced viscous Burgers equation at Reynolds number 20 on 16 grid points with 4,000 time intervals, has R ≈ 43.59 by the authors’ figure, yet their classical simulation shows the truncation error still falling exponentially up to N = 4. That is numerical evidence, not a proof.",
      ],
    },
    {
      heading: "Schrödingerisation and LCHS: dissipation written as a mixture of unitary evolutions",
      body: [
        "Jin, Liu and Yu (posted 28 December 2022) start from du/dt = −Au and split A = H + iH̄ into Hermitian parts, with H ⪰ 0 for stability; the heat equation is the case H̄ = 0. Their warped phase transformation adds one variable p and sets v(t, p) = e^(−p)u(t) for p > 0, with the even extension e^(−|p|)u(0) as initial data. Because ∂ₚv = −v, the equation for v is first order in p, and a Fourier transform in p turns it into one Schrödinger equation per frequency η, with Hermitian Hamiltonian ηH + H̄. On a grid of N_p points in p the extra register needs log₂ N_p qubits, and u is recovered by projecting onto p > 0, with success probability that amplitude amplification lifts at a cost of order ‖u(0)‖/‖u(t)‖. Their Theorem 3 gives Õ(q s t ‖H‖max/ε) for Hermitian H, where the 1/ε comes from the size of the p grid.",
        "An, Liu and Lin (posted March 2023) prove an exact identity instead. For A = L + iH with L positive semidefinite, the propagator of du/dt = −Au equals an integral over k of the weight 1/(π(1 + k²)) times the unitary evolution under the Hamiltonian H + kL. The weight is the Cauchy density, positive and of total mass 1, so the integral can be discretised and applied with an LCU circuit. Any A can be brought into this form by shifting L by a multiple of the identity. Their Theorem 2 needs O((‖u₀‖ + ‖b‖L1)/‖u(T)‖) state-preparation queries, which they argue matches a lower bound of order q, while matrix queries grow like T^(1+1/p)/ε^(1+2/p) for a p-th order product formula. For b = 0 they contrast this with O(q ‖A‖T log(1/ε)) initial-state queries for a solver built on a quantum linear system.",
        "Both methods rest on the same Fourier pair: the integral of e^(−ikx)/(π(1 + k²)) over all k equals e^(−|x|). For a positive semidefinite generator each eigen-component e^(−λt) is an average of phases e^(−ikλt). The check script tests both on the 4-point heat matrix (eigenvalues 9.549, 34.549, 65.451 and 90.451) at t = 0.05.",
      ],
      table: {
        caption: "QuantumAtlas computation: error in reproducing e^(−At) (LCHS, integral cut at |k| ≤ K, spectral-norm error) and u(t) from u(0) = (1, 0.5, −0.25, 0.125) (Schrödingerisation, p in [−10, 10) on N_p FFT points, read at p ≈ 1).",
        headers: ["Method", "Truncation", "Extra qubits", "Error"],
        rows: [
          ["LCHS", "K = 10", "not applicable", "1.13 × 10⁻²"],
          ["LCHS", "K = 100", "not applicable", "7.30 × 10⁻⁵"],
          ["LCHS", "K = 1,000", "not applicable", "1.63 × 10⁻⁷"],
          ["Schrödingerisation", "N_p = 64", "6", "1.45 × 10⁻²"],
          ["Schrödingerisation", "N_p = 256", "8", "3.31 × 10⁻⁴"],
          ["Schrödingerisation", "N_p = 1,024", "10", "5.90 × 10⁻⁵"],
          ["Schrödingerisation", "N_p = 4,096", "12", "2.36 × 10⁻⁶"],
        ],
      },
      after: [
        "The cut-off K matters because the Cauchy tail is heavy: the weight beyond |k| = K is 1 − (2/π) arctan K, which is 6.3 × 10⁻² at K = 10 and 6.4 × 10⁻⁴ at K = 1,000. The errors above are smaller because no eigenvalue of this matrix is near zero, so the oscillating tail largely cancels; a generator with an eigenvalue at zero would feel the full tail weight. The Schrödingerisation errors come from the kink of e^(−|p|) at p = 0, which a Fourier grid resolves slowly.",
      ],
    },
    {
      heading: "Where an exponential advantage is proven, and where only a polynomial one",
      body: [
        "The speedup label depends on the problem class and the input model, and the papers checked for this page pull in different directions. The table lists what each one proves, in its own terms.",
      ],
      table: {
        caption: "What has been proved about the size of the speedup. Statements as given by the authors in the pages opened on 26 December 2026.",
        headers: ["Paper", "Posted", "Problem", "What is shown"],
        rows: [
          ["Montanaro, Pallister", "Dec 2015", "Finite-element boundary value problems, output a linear functional", "Polynomial speedup growing with dimension; at most about quadratic for typical 3+1-D problems; no super-polynomial speedup in fixed dimension for smooth solutions; quantum can be slower for smooth low-dimensional problems"],
          ["Berry, Childs, Ostrander, Wang", "Jan 2017", "Linear ODEs, constant coefficients", "Cost polynomial in log(1/ε), exponentially better in precision than earlier quantum methods"],
          ["Childs, Liu, Ostrander", "Feb 2020", "Poisson and second-order elliptic PDEs", "Cost poly(d, log(1/ε)) in spatial dimension d, improving on poly(1/ε)"],
          ["Liu et al.", "Nov 2020", "Quadratic nonlinear ODEs", "Efficient for R < 1; worst-case exponential in T for R ≥ √2"],
          ["Babbush et al.", "Mar 2023", "2ⁿ coupled classical oscillators, kinetic energy of one", "Cost polynomial in n; BQP-complete; any classical algorithm needs 2^Ω(n) oracle queries"],
        ],
      },
      after: [
        "Read together, these say that an exponential gain needs a problem whose size is exponential in the number of qubits, whose input is given by formulas or oracles rather than tabulated data, and whose answer is a single global quantity. Babbush et al.’s oscillator network meets all three by construction. A finite-element model of a part in three dimensions usually does not: its grid is only polynomially large in the desired accuracy, so the gain is polynomial, as Montanaro and Pallister showed, and they note that earlier claims of exponential speedup for this task had not fully accounted for the accuracy parameter.",
      ],
    },
    {
      heading: "Hardware runs and explicit resource counts",
      body: [
        "The one experiment checked for this page is by Xin, Wei, Cui, Xiao, Arrazola, Lamata, Kong, Lu, Solano and Long (posted July 2018). They used a four-qubit NMR processor (the four carbon-13 nuclei of crotonic acid, on a 400 MHz spectrometer) to solve dx/dt = Mx + b with the 4×4 matrix M = I⊗I + 2I⊗σx at t = 0.4, using a fourth-order truncated Taylor series written as a linear combination of unitaries. Over five parameter settings they report an average state fidelity of about 0.936(5), a similarity between measured and predicted vectors of 99.63% to 99.75%, and errors of about 6% overall. Individual components can be further off: in one setting a component predicted at 0.635 was measured at 0.389. The run confirms that the LCU circuit works; with a four-dimensional problem it cannot test a speedup.",
        "The most detailed cost study opened for this page is by Jennings, Lostaglio, Lowrie, Pallister and Sornborger (posted September 2023, published in Quantum in December 2024), which they describe as the first non-asymptotic cost computation for encoding solutions of general linear ODEs. They show that stable dissipative dynamics can be fast-forwarded, so the history state needs only O(T^(1/2)) queries for any stable linear system, while Hamiltonian dynamics is the boundary case. For a homogeneous history-state example at ε = 10⁻¹⁰ they fit their bounds over T from 10⁶ to 10¹⁵ as Q ≤ 6,133 T log T without the stability argument and Q ≤ 7,260 √T log T with it. The ratio of those two fits at T = 10¹⁰ is about 84,000; the authors’ figure caption states a reduction of up to 90,480 times there. Their logical qubit count is a + 13 + ⌈log₂[((M + 1)(k + 1) + p)N]⌉ for a block encoding with a ancillas, M steps, Taylor order k and p idle steps.",
      ],
      table: {
        caption: "Asymptotic scaling in evolution time reported by Jennings et al. (2024, Tables 3 to 5) against the earlier works they cite.",
        headers: ["Example", "Output", "Earlier scaling", "Jennings et al."],
        rows: [
          ["Linearised collisional plasma", "History state", "Õ(T)", "Õ(T^(1/2))"],
          ["Damped forced oscillators, before equilibrium", "History state", "about T^(5/2)", "about T^(3/2) or T^(1/2), depending on the error scheme"],
          ["Dissipative quadratic nonlinear ODE", "History state", "Õ(T)", "Õ(T^(1/2))"],
          ["Dissipative quadratic nonlinear ODE", "Final-time state", "Õ(T)", "Õ(T^(3/4))"],
        ],
      },
    },
    {
      heading: "Open questions and how to read a claim about quantum PDE solvers",
      body: [
        "Several basic questions are still open in the papers opened for this page. Berry’s 2010 paper states that the best possible dependence on evolution time for general linear differential equations was open, in contrast with the linear lower bound known for Hamiltonian simulation. Liu et al. leave nonlinear equations with 1 ≤ R < √2 unresolved. Time-dependent coefficients without loss of precision were left open by Berry, Childs, Ostrander and Wang. And no paper checked here gives an end-to-end resource count for an industrially sized PDE that includes state preparation, the observable and error correction together.",
        "Announcements of quantum PDE or CFD solvers can be checked with a short list.",
      ],
      bullets: [
        "Is the equation linear, or nonlinear with a stated R below 1? A turbulent flow claim without R is outside the proven regime.",
        "How does κ grow with the grid, and is the gain stated against Euler stepping or against the best classical method (multigrid, fast transforms, implicit or tensor methods)?",
        "What number comes out, and how many repetitions does its precision need? A picture of the whole field is not a realistic quantum output.",
        "How is the initial condition prepared, and how is the coefficient data loaded?",
        "Is the run on hardware a test of the circuit at a few qubits, like the 2018 NMR experiment, or a measured advantage? So far only the former exists.",
        "Does a variational or hybrid method claim the speedup of the fault-tolerant methods above? Those proofs do not carry over.",
      ],
    },
  ],
  refs: [
    { title: "High-order quantum algorithm for solving linear differential equations (full text)", url: "https://arxiv.org/pdf/1010.2745", publisher: "D. W. Berry, arXiv:1010.2745 (v1 13 October 2010, v2 28 January 2014), DOI 10.1088/1751-8113/47/10/105301", note: "Opened 26 December 2026. Full-text PDF (v2): checked the problem dx/dt = A(t)x + b(t), the history state Σ|tⱼ⟩|xⱼ⟩, the padding interval, N_t = O((Δt)^(1+1/p)/ε^(1/p)), κ = O(N_t κ_V), the conditions on A (diagonalisable, |arg(−λ)| ≤ α, A(α)-stable method) and Theorem 9. The abstract page gave the v1 date, the DOI and the phrase on scaling close to Δt²." },
    { title: "Quantum algorithm for linear differential equations with exponentially improved dependence on precision (full text)", url: "https://arxiv.org/pdf/1701.03684", publisher: "D. W. Berry, A. M. Childs, A. Ostrander, G. Wang, arXiv:1701.03684 (January 2017), DOI 10.1007/s00220-017-3002-y", note: "Opened 26 December 2026. Full-text PDF: checked Theorem 9’s query count with κ_V, s, g, β, T‖A‖, the definition of g, the truncated Taylor linear system, the padding with p = m giving success probability at least about 1/(78g²), O(g) amplification rounds, and the open problem of time-dependent coefficients. The abstract page gave the submission date and DOI." },
    { title: "High-precision quantum algorithms for partial differential equations", url: "https://arxiv.org/abs/2002.07868v1", publisher: "A. M. Childs, J.-P. Liu, A. Ostrander, arXiv:2002.07868 (18 February 2020), DOI 10.22331/q-2021-11-10-574", note: "Opened 26 December 2026. Abstract page: checked the finite difference algorithm for the Poisson equation, the spectral algorithm for second-order elliptic equations, and the improvement from poly(1/ε) to poly(d, log(1/ε))." },
    { title: "Quantum algorithms and the finite element method (full text)", url: "https://arxiv.org/pdf/1512.05903", publisher: "A. Montanaro, S. Pallister, arXiv:1512.05903 (version dated 26 February 2016)", note: "Opened 26 December 2026. Full-text PDF: checked the polynomial speedup growing with dimension, at most about quadratic for typical 3+1-dimensional problems, no super-polynomial speedup in fixed dimension for smooth solutions, κ = O(N^(2/d)) for linear elements, the linear-functional output task and the remark that earlier work claimed an exponential speedup." },
    { title: "Efficient quantum algorithm for dissipative nonlinear differential equations (full text)", url: "https://arxiv.org/pdf/2011.03185", publisher: "J.-P. Liu, H. Ø. Kolden, H. K. Krovi, N. F. Loureiro, K. Trivisa, A. M. Childs, arXiv:2011.03185 (November 2020), DOI 10.1073/pnas.2026805118", note: "Opened 26 December 2026. Full-text PDF (v4): checked the quadratic ODE form, the definition of R, Theorem 1 (R < 1, query count s T² q poly(log T, log n, log 1/ε)/ε), Theorem 2 (exponential worst case for R ≥ √2, 1 ≤ R < √2 open), the truncation bound ‖u_in‖R^N(1 − e^(Re λ₁ t))^N and the Burgers test (Re = 20, 16 points, 4,000 steps, N = 4, R ≈ 43.59). The abstract page gave the date and the PNAS DOI." },
    { title: "Quantum simulation of partial differential equations via Schrodingerisation (full text)", url: "https://arxiv.org/pdf/2212.13969", publisher: "S. Jin, N. Liu, Y. Yu, arXiv:2212.13969 (28 December 2022), DOI 10.1103/PhysRevLett.133.230602", note: "Opened 26 December 2026. Full-text PDF: checked the splitting A = H + iH̄, the warped variable v = e^(−p)u with even extension, the Fourier transform giving Hamiltonians ηH + H̄, the log₂ N extra qubits, recovery by projection onto p > 0 and Theorem 3’s cost with its 1/ε factor. The abstract page gave the date and DOI." },
    { title: "Linear combination of Hamiltonian simulation for non-unitary dynamics with optimal state preparation cost (full text)", url: "https://arxiv.org/pdf/2303.01029", publisher: "D. An, J.-P. Liu, L. Lin, arXiv:2303.01029 (v2 24 October 2023)", note: "Opened 26 December 2026. Full-text PDF: checked Theorem 1 (Cauchy weight 1/(π(1 + k²)), Hamiltonian H + kL, L positive semidefinite, shift trick), Theorem 2 (state-preparation queries O((‖u₀‖ + ‖b‖L1)/‖u(T)‖), matrix queries with T^(1+1/p)/ε^(1+2/p)) and the comparison with linear-system-based Dyson series solvers." },
    { title: "Exponential quantum speedup in simulating coupled classical oscillators", url: "https://arxiv.org/abs/2303.13012v3", publisher: "R. Babbush, D. W. Berry, R. Kothari, R. D. Somma, N. Wiebe, arXiv:2303.13012 (23 March 2023), DOI 10.1103/PhysRevX.13.041041", note: "Opened 26 December 2026. Abstract page (v3): checked 2ⁿ coupled oscillators, cost polynomial in n and almost linear in time, the kinetic-energy task, BQP-completeness and the 2^Ω(n) classical query lower bound." },
    { title: "A quantum algorithm for solving linear differential equations: theory and experiment (full text)", url: "https://arxiv.org/pdf/1807.04553", publisher: "T. Xin, S. Wei, J. Cui, J. Xiao, I. Arrazola, L. Lamata, X. Kong, D. Lu, E. Solano, G. Long, arXiv:1807.04553 (13 July 2018)", note: "Opened 26 December 2026. Full-text PDF: checked the four-qubit NMR processor (crotonic acid, 400 MHz spectrometer), the matrix M = I⊗I + 2I⊗σx, t = 0.4, Taylor order 4 with LCU, the average fidelity of about 0.936(5), the similarity range 99.63% to 99.75%, the 6% error statement and the Table I component 0.635 against 0.389." },
    { title: "The cost of solving linear differential equations on a quantum computer: fast-forwarding to explicit resource counts (full text)", url: "https://arxiv.org/pdf/2309.07881", publisher: "D. Jennings, M. Lostaglio, R. B. Lowrie, S. Pallister, A. T. Sornborger, arXiv:2309.07881 (September 2023), Quantum, DOI 10.22331/q-2024-12-10-1553", note: "Opened 26 December 2026. Full-text PDF (first 100,000 characters): checked the O(T^(1/2)) history-state result for stable systems, the fits Q ≤ 6,133 T log T and Q ≤ 7,260 √T log T at ε = 10⁻¹⁰, the caption figure of up to 90,480 times at T = 10¹⁰, Tables 3 to 5 and the logical qubit formula. The abstract page (v3) gave the dates and DOI." },
  ],
};
