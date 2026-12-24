import type { DeepProfile } from "../deepTypes";

export const quantumSignalProcessing: DeepProfile = {
  checkedOn: "December 24, 2026",
  sections: [
    {
      heading: "The QSP theorem in the Wx convention, and why conventions matter",
      body: [
        "The cleanest statement is the one in Martyn, Rossi, Tan and Chuang’s 2021 tutorial, which this page follows. Their Eq. 1 defines the signal operator W(a) as the 2 × 2 matrix with a on the diagonal and i√(1 − a²) off the diagonal, an X rotation by −2 arccos a. Eq. 2 defines the phase operator S(φ) = e^(iφZ), a Z rotation by −2φ. Eq. 3 defines the sequence U_Φ = e^(iφ₀Z) W(a) e^(iφ₁Z) W(a) ⋯ W(a) e^(iφ_d Z), with d signal uses and d + 1 phases. They call this the Wx convention.",
        "Their Theorem 1 says the sequence equals [[P(a), i Q(a) √(1 − a²)], [i Q*(a) √(1 − a²), P*(a)]] for polynomials P and Q, and that phases exist for a given pair exactly when three conditions hold: (i) P has degree at most d and Q at most d − 1; (ii) P has parity d mod 2 and Q has parity (d − 1) mod 2; (iii) |P|² + (1 − a²)|Q|² = 1 for all a in [−1, 1]. Condition (iii) is unitarity of the first row; conditions (i) and (ii) follow from counting factors of a and √(1 − a²) along each path through the product.",
        "For applications the tutorial uses a looser target. It defines Poly(a) = ⟨+|U_Φ|+⟩ = Re P(a) + i Re Q(a) √(1 − a²) and states that any real polynomial with parity d mod 2, degree at most d and magnitude below 1 on [−1, 1] can be accurately approximated this way. It also notes why the |0⟩ entry alone is restrictive: at a = ±1 the signal W is proportional to the identity, so ⟨0|U|0⟩ has magnitude 1 there whatever the phases.",
        "Several small facts were checked in NumPy 2.5.3 for this page. With all phases zero the top-left entry is the Chebyshev polynomial T_d(a) = cos(d arccos a), to 9.4 × 10⁻¹⁶ for d = 1 to 7 at a = 0.3. Adding 0.3 to the first phase and subtracting 0.3 from the last left P unchanged to 2.2 × 10⁻¹⁶, which is why one phase can be set to zero. The table lists the conventions a reader will meet and how they convert.",
      ],
      table: {
        caption: "QSP conventions and how they relate. Relations in the last column were checked numerically for this page at a = 0.42 (errors below 3 × 10⁻¹⁶).",
        headers: ["Convention", "Signal operator", "Phase operator", "Where it appears", "Relation to Wx"],
        rows: [
          ["Wx", "W(a), an X rotation by −2 arccos a", "e^(iφZ)", "Martyn et al. 2021, Eq. 3; pyqsp option, the only one sym_qsp supports", "Reference"],
          ["Wz", "A Z rotation encoding a", "X rotations", "pyqsp option", "Conjugate every gate by a Hadamard: H W(a) H = e^(i arccos(a) Z)"],
          ["Reflection", "R(a) = √(1 − a²) X + a Z", "e^(iφZ)", "Martyn et al. 2021, Eqs. 14 and 25; QSVT", "R(a) = −i e^(iπZ/4) W(a) e^(iπZ/4), so phases shift by π/4 at the ends and π/2 inside"],
          ["Trigonometric (data re-uploading)", "R_z(x) with x an angle", "A(θ, φ) = R_y R_z, two angles per layer", "Bu et al. 2025 experiment", "Different family: polynomials in e^(ix), with two free angles per layer"],
        ],
      },
      after: [
        "The QSVT lesson works out the reflection-convention translation in detail and shows how a phase list copied across conventions silently gives the wrong polynomial. The practical rule is the same here: whatever source a phase list comes from, check it by forward simulation in the convention your circuit uses before trusting it.",
      ],
    },
    {
      heading: "From NMR composite gates to optimal simulation: what the 2016 papers established",
      body: [
        "Low, Yoder and Chuang’s March 2016 paper, “The methodology of resonant equiangular composite quantum gates”, set up the problem in the language of pulse design. All primitive gates act on one spin and rotate by the same angle θ; only their phases differ. According to the abstract, the paper characterises the full family of achievable responses as functions of θ, gives an efficient algorithm that decomposes an achievable response into its shortest gate sequence, shows how to choose, for a fixed length L, the achievable response that best approximates a target on its quadratures, and uses ideas from classical discrete-time signal processing to build compensated gates with optimal bandwidth. That is the origin of the name: the rotation angle plays the role of a signal, and the phase list plays the role of a filter.",
        "Three months later, Low and Chuang’s “Optimal Hamiltonian Simulation by Quantum Signal Processing” moved the same structure inside an algorithm. In their three-step description, the eigenvalues of a Hamiltonian are encoded into a single ancilla qubit, transformed by an optimal-length sequence of single-qubit rotations, and the ancilla is projected with near-unit success probability. For a d-sparse Hamiltonian evolved for time t to error ε, the abstract reports O(t d ‖H‖_max + log(1/ε)/log log(1/ε)) queries: time and precision costs add instead of multiplying.",
        "Gilyén, Su, Low and Wiebe (2018) then applied polynomial transformations to the singular values of any block of a unitary, listed applications from fractional queries to principal component regression, and proved a lower bound on the method’s efficiency that, in their words, often gives optimal results. Martyn and co-authors’ 2021 tutorial, published in PRX Quantum, presented search, phase estimation and Hamiltonian simulation as instances of one construction.",
      ],
      bullets: [
        "What was proved: an exact characterisation of reachable polynomials for single-qubit equiangular sequences, and an existence-plus-construction route from an admissible polynomial to its phases.",
        "What was proved for simulation: a query bound for sparse Hamiltonians that the authors state is optimal.",
        "What was not settled in 2016: a numerically stable way to compute phases at high degree, which took until about 2020.",
      ],
    },
    {
      heading: "Worked example: three equal pulses whose flip amplitude is exactly x³",
      body: [
        "This example is new to the site. The lessons use zero phases (Chebyshev polynomials), a degree-2 complex example, and the sign-like quintic (15x − 10x³ + 3x⁵)/8; the composite-pulse dictionary entry uses BB1. Here the target is the simplest odd polynomial that vanishes to high order at x = 0: P(x) = x³.",
        "Is x³ admissible as the top-left entry? Degree 3 and odd parity are fine. Condition (iii) needs an even polynomial Q of degree at most 2 with (1 − x²)|Q|² = 1 − x⁶, that is |Q(x)|² = 1 + x² + x⁴. Try Q(x) = x² + c with |c| = 1: then |Q|² = x⁴ + 2 Re(c) x² + 1, which matches when Re(c) = 1/2, so c = e^(±iπ/3). An admissible pair exists, so phases must exist.",
        "A least-squares search over four phases, solving P(x) = x³ at eight Chebyshev nodes, returned Φ = (0, −π/3, π/3, 0) to machine precision, with Q(x) = x² + e^(−iπ/3). Forward simulation over 2,001 points gave a maximum deviation of 5.8 × 10⁻¹⁶ from x³, and the identity |P|² + (1 − x²)|Q|² = 1 held to 8.9 × 10⁻¹⁶. Repeating the search at degree 5 returned Φ = (0, π/5, −3π/5, 3π/5, −π/5, 0) with P(x) = x⁵ to 7.0 × 10⁻¹⁶. A guessed continuation of this antisymmetric multiples-of-π/d pattern failed at degree 7 (error 0.30), so it is not a general formula.",
        "To read the result as a pulse, set x = cos(θ/2), where θ is the rotation angle of each pulse. An intended π pulse with a fractional amplitude error ε has θ = π(1 + ε). The trace follows the state |0⟩ through the degree-3 sequence at ε = 0.10, where x = −0.15643. Gates are applied right to left from the formula, so φ₃ acts first.",
      ],
      table: {
        caption: "Step-by-step state trace of the degree-3 sequence at x = −0.15643 (pulse 10% too strong), computed in NumPy 2.5.3. The final amplitude of |0⟩ equals x³ = −0.003828.",
        headers: ["Step", "Gate", "Amplitude of |0⟩", "Amplitude of |1⟩", "Probability of |0⟩"],
        rows: [
          ["0", "start", "1", "0", "1"],
          ["1", "e^(iφ₃Z), φ₃ = 0", "1", "0", "1"],
          ["2", "W(x)", "−0.15643", "0.98769i", "0.024472"],
          ["3", "e^(iφ₂Z), φ₂ = π/3", "−0.07822 − 0.13548i", "0.85536 + 0.49384i", "0.024472"],
          ["4", "W(x)", "−0.47553 + 0.86603i", "−0.15451i", "0.976127"],
          ["5", "e^(iφ₁Z), φ₁ = −π/3", "0.51224 + 0.84483i", "0.13381 − 0.07725i", "0.976127"],
          ["6", "W(x)", "−0.00383", "−0.85536 + 0.51801i", "0.000015"],
          ["7", "e^(iφ₀Z), φ₀ = 0", "−0.00383", "−0.85536 + 0.51801i", "0.000015"],
        ],
      },
      after: [
        "After one pulse the flip leaves 2.4% in |0⟩. The phase rotation turns the axis of the second pulse so that the qubit is sent most of the way back (97.6% in |0⟩ after step 4). The third pulse, about yet another axis, completes the flip with a residual amplitude of (−0.15643)³. Phase rotations never change the probabilities on their own (steps 3, 5 and 7); they only decide how the next pulse combines with the last.",
      ],
    },
    {
      heading: "Robustness against amplitude error: one, three and five pulses",
      body: [
        "Because P(x) = x^d, the probability of failing to flip is |P|² = x^(2d), which is the single-pulse failure x² raised to the power d. The table evaluates it across error sizes. Each entry is a direct forward simulation with the phases above, not the formula, and the two agree to rounding.",
      ],
      table: {
        caption: "Probability that |0⟩ is not flipped, for a target π pulse with fractional amplitude error ε (every pulse in a sequence carries the same error). Computed in NumPy 2.5.3; the five-pulse value at ε = 0.02 is below 10⁻¹⁵.",
        headers: ["ε", "x = cos(π(1 + ε)/2)", "Single pulse, x²", "Degree 3, x⁶", "Degree 5, x¹⁰"],
        rows: [
          ["0.02", "−0.03141", "9.87 × 10⁻⁴", "9.60 × 10⁻¹⁰", "9.3 × 10⁻¹⁶"],
          ["0.05", "−0.07846", "6.16 × 10⁻³", "2.33 × 10⁻⁷", "8.84 × 10⁻¹²"],
          ["0.10", "−0.15643", "2.45 × 10⁻²", "1.47 × 10⁻⁵", "8.78 × 10⁻⁹"],
          ["0.20", "−0.30902", "9.55 × 10⁻²", "8.71 × 10⁻⁴", "7.94 × 10⁻⁶"],
          ["0.30", "−0.45399", "0.206", "8.76 × 10⁻³", "3.72 × 10⁻⁴"],
        ],
      },
      code: {
        caption: "The degree-3 sequence checked at four signal values. Run on 24 December 2026 with Python 3.13, NumPy 2.5.3. Output: x=−0.90000 P=−0.729000 x^3=−0.729000 |Q|^2=2.466100 1+x^2+x^4=2.466100; x=−0.15643 P=−0.003828 x^3=−0.003828 |Q|^2=1.025069; x=+0.30000 P=+0.027000 |Q|^2=1.098100; x=+0.70000 P=+0.343000 |Q|^2=1.730100, each |Q|² matching 1 + x² + x⁴.",
        lines: [
          "import numpy as np",
          "def W(x):                      # signal rotation, Wx convention",
          "    s = np.sqrt(1 - x**2)",
          "    return np.array([[x, 1j*s], [1j*s, x]])",
          "def S(phi):                    # phase rotation e^(i phi Z)",
          "    return np.diag([np.exp(1j*phi), np.exp(-1j*phi)])",
          "def qsp(phases, x):",
          "    U = S(phases[0])",
          "    for phi in phases[1:]:",
          "        U = U @ W(x) @ S(phi)",
          "    return U",
          "phases = [0, -np.pi/3, np.pi/3, 0]          # degree 3",
          "for x in (-0.9, -0.15643, 0.3, 0.7):",
          "    U = qsp(phases, x)",
          "    P, Q = U[0, 0], U[0, 1] / (1j*np.sqrt(1 - x**2))",
          "    print(f'x={x:+.5f}  P={P.real:+.6f}  x^3={x**3:+.6f}  '",
          "          f'|Q|^2={abs(Q)**2:.6f}  1+x^2+x^4={1+x**2+x**4:.6f}')",
        ],
      },
      after: [
        "Three cautions keep this honest. First, these are state figures for one input: the phase of the flipped amplitude, −0.85536 + 0.51801i at ε = 0.10 in the trace, still depends on ε, so as a gate the sequence is less robust than the table suggests, the state-versus-gate distinction that the composite-pulse dictionary entry stresses. Second, the sequence is three or five times longer, so it helps only when the systematic error costs more than the extra decoherence. Third, the model has ideal, instantaneous phase changes and no other noise; the numbers illustrate the mechanism, not any device.",
      ],
    },
    {
      heading: "Finding phases by optimisation: a sign-like response from degree 5 to 161",
      body: [
        "Sharp responses need many phases, found numerically. This example follows the symmetric-phase idea that pyqsp’s recommended solver uses: restrict to φ_k = φ_(d−k), which halves the unknowns, and fit the real part of P to a target. The target here is a sign-like step: Re P(x) should equal +0.9 on [δ, 1]. Oddness then forces −0.9 on [−1, −δ]. The gap (−δ, δ) is left free, and 0.9 leaves headroom below the bound of 1.",
        "Method, all chosen for this page: the residuals Re P_Φ(x_j) − 0.9 at the Chebyshev nodes of [0, 1] that lie in [δ, 1] (4d + 40 nodes before the cut), minimised by Levenberg–Marquardt least squares in SciPy 1.18.1, starting from φ₀ = φ_d = π/4 with all other phases zero. The achieved error is then measured on 4,001 evenly spaced points in [δ, 1], so it is not the fitting residual. Odd symmetry was confirmed for every fit, and max |Re P| over [−1, 1] never exceeded 1.",
      ],
      table: {
        caption: "Maximum error |Re P(x) − 0.9| over δ ≤ x ≤ 1 achieved by the fitted symmetric phases, for three gap widths δ. Computed in NumPy 2.5.3 and SciPy 1.18.1; each fit took under 5 seconds on this page’s machine.",
        headers: ["Degree d", "δ = 0.2", "δ = 0.1", "δ = 0.05"],
        rows: [
          ["5", "0.341", "0.594", "0.743"],
          ["11", "0.110", "0.335", "0.593"],
          ["21", "1.53 × 10⁻²", "0.135", "0.377"],
          ["31", "1.97 × 10⁻³", "4.18 × 10⁻²", "0.229"],
          ["41", "2.32 × 10⁻⁴", "1.86 × 10⁻²", "0.131"],
          ["61", "2.19 × 10⁻⁶", "2.39 × 10⁻³", "5.47 × 10⁻²"],
          ["81", "2.24 × 10⁻⁷", "2.84 × 10⁻⁴", "2.56 × 10⁻²"],
          ["101", "3.42 × 10⁻⁹", "3.09 × 10⁻⁵", "7.09 × 10⁻³"],
          ["121", "2.35 × 10⁻⁹", "2.89 × 10⁻⁶", "3.83 × 10⁻³"],
          ["161", "1.26 × 10⁻⁸", "3.55 × 10⁻⁷", "5.46 × 10⁻⁴"],
        ],
      },
      after: [
        "The table shows the trade-off that Martyn and co-authors state as degree O((1/Δ) log(1/ε)). Read along a diagonal: δ = 0.2 at degree 41 gives 2.3 × 10⁻⁴, δ = 0.1 at degree 81 gives 2.8 × 10⁻⁴, and δ = 0.05 at degree 161 gives 5.5 × 10⁻⁴. Halving the gap roughly doubles the degree for the same error. Down a column the error falls roughly geometrically with degree, the log(1/ε) part. In the δ = 0.2 column the error stops falling near 10⁻⁸ to 10⁻⁹ at degree 101 and above; this run did not establish why, and the optimiser’s stopping tolerances are the first suspect.",
        "Was the optimiser stuck in a poor local minimum? A linear check says no. The best odd polynomial of the same degree in the least-squares sense, found by solving a linear system in the Chebyshev basis, gave the same maximum error to four significant figures in every case tested: 1.532 × 10⁻² for (δ, d) = (0.2, 21), 2.324 × 10⁻⁴ for (0.2, 41), 1.861 × 10⁻² for (0.1, 41), 2.844 × 10⁻⁴ for (0.1, 81), 2.561 × 10⁻² for (0.05, 81) and 3.086 × 10⁻⁵ for (0.1, 101). So the nonlinear phase fit reached the same polynomial that a direct fit would choose. A minimax (Remez) target would give a somewhat smaller worst-case error at each degree than these least-squares fits.",
        "For δ = 0.1 and degree 21 the phases start 0.76486, 0.02711, −0.03498, 0.04457, −0.05654, grow towards the middle pair (−0.7524, −0.7524), then repeat in reverse. One more check matters: Re P is not itself an amplitude of U_Φ. Running the sequence with every phase negated gives a top-left entry equal to the complex conjugate of P (verified to zero rounding error over 801 points), so averaging the two sequences with one extra ancilla, as in a linear combination of unitaries, block-encodes Re P.",
      ],
    },
    {
      heading: "Phase-finding algorithms and their numerical behaviour",
      body: [
        "Existence of phases was settled early; computing them stably took longer. Dong and co-authors note that earlier methods relied on variable-precision arithmetic and worked only for fairly low degree. Haah’s 2018 paper, published in Quantum in 2019, analysed the decomposition of a periodic function into the QSP product form; its abstract gives a running time of O(N³ polylog(N/ε)) in the random-access memory model for degree N and accuracy ε, and says earlier work had assumed a strong arithmetic model without analysing numerical stability.",
        "In 2020 two groups reported methods that run in ordinary double precision. Chao, Ding, Gilyén, Huang and Szegedy combined “halving”, based on a new algebraic uniqueness theorem, with “capitalisation”; their abstract reports finding sequences of more than 3,000 angles within 5 minutes for applications such as Hamiltonian simulation. Dong, Meng, Whaley and Lin took an optimisation route instead, demonstrated it on Hamiltonian simulation, eigenvalue filtering and the quantum linear system problem, and report phase factors for polynomials of degree above 10,000 with error below 10⁻¹².",
        "Software follows both lines. The pyqsp README lists a laurent method based on the Chao et al. paper, which it says computes phases exactly by divide and conquer but can become unstable at high degree, and a sym_qsp method, an iterative quasi-Newton solver for symmetric protocols based on the Dong et al. paper and on the QSPPACK code, which it describes as almost invariably quick and numerically stable and recommends for new users; laurent is the default. The README notes that sym_qsp supports only the Wx convention and the default measurement basis, and ships ready-made targets including sign, threshold, inverse, Hamiltonian simulation and an erf-based step.",
      ],
      table: {
        caption: "Phase-finding approaches as their sources describe them. Scale figures are the authors’ reported values; the last row is this page’s own run, given as an illustration.",
        headers: ["Approach", "Source and year", "Idea", "Reported scale or cost"],
        rows: [
          ["Product decomposition", "Haah, arXiv 2018 (Quantum, 2019)", "Factor a periodic function into SU(2) factors, with a stability analysis", "O(N³ polylog(N/ε)) time for degree N"],
          ["Halving and capitalisation", "Chao, Ding, Gilyén, Huang, Szegedy, arXiv 2020", "Algebraic uniqueness theorem plus a conditioning trick, double precision", "More than 3,000 angles within 5 minutes"],
          ["Optimisation", "Dong, Meng, Whaley, Lin, arXiv 2020", "Minimise the mismatch between the QSP response and the target, double precision", "Degree above 10,000 with error below 10⁻¹²"],
          ["Symmetric quasi-Newton", "pyqsp sym_qsp (README)", "Symmetric phases, Chebyshev basis, based on Dong et al. and QSPPACK", "Described as almost invariably quick and numerically stable; no figure given"],
          ["Least squares, this page", "SciPy Levenberg–Marquardt, December 2026", "Symmetric phases fitted at Chebyshev nodes", "Degree 161 in under 5 seconds; error floor near 10⁻⁸"],
        ],
      },
    },
    {
      heading: "Lifting QSP to a matrix: block-encodings, walks and readout",
      body: [
        "Single-qubit QSP becomes an algorithm when x is no longer a number but an eigenvalue. Suppose a unitary U holds H/λ in its top-left block, a block-encoding. Qubitization builds from U a walk operator that, in a two-dimensional subspace attached to each eigenvalue E_k, acts as a rotation by arccos(E_k/λ), which is W(x) with x = E_k/λ. Interleaving that walk with phase rotations on one control qubit then applies the same QSP phases in every subspace at once, so the block becomes P(H/λ). QSVT instead alternates U and U† with projector-controlled phases and reaches singular values of non-Hermitian blocks; the QSVT page and lesson cover that construction.",
        "Three costs appear that the single-qubit picture hides. The block-encoding has its own price, worked through on the linear-combination-of-unitaries page, and the polynomial is in H/λ, so a degree budget is set by λt rather than by t. Readout is probabilistic: the block P(H/λ) is reached only when the ancillas return to their start state, with probability ‖P(H/λ)|ψ⟩‖², which may need amplitude amplification. And conventions multiply: the walk, the reflection form and the Wx form each need their own phase translation.",
      ],
      bullets: [
        "Degree budget for time evolution: roughly λt plus a margin growing like log(1/ε); the qubitization lesson tabulates these degrees from the Bessel-function tail.",
        "Ancillas: one for the phase qubit, plus the block-encoding’s own; one more to take a real part.",
        "Gates per degree: one block-encoding (or its inverse) plus a few controlled operations; the phase rotations themselves are single-qubit Z rotations.",
      ],
    },
    {
      heading: "What QSP experiments on hardware have and have not shown",
      body: [
        "Kikuchi, Mc Keever, Coopmans, Lubasch and Benedetti, of Quantinuum and RIKEN, ran QSP-based Hamiltonian simulation on the Quantinuum H1-1 trapped-ion computer (ytterbium-171 ions, 20 qubits available at the time, all-to-all connectivity). They simulated one-dimensional Ising chains in a transverse field (the three-site chain also had a longitudinal field) and measured how the entanglement entropy of a subsystem grows with time. Phases came from pyqsp, and the degree at each time was chosen to minimise a classical upper bound on total infidelity that includes hardware noise, so longer times used higher degree.",
        "Their error mitigation divided post-selected expectation values by the expected survival factor under a depolarising model; the authors note that the variance of this estimate grows exponentially with the two-qubit gate count. With mitigation, the three-site data agreed with exact and noiseless QSP values up to Jt = 0.6, while unmitigated data drifted from about Jt = 0.1. In the four-site run agreement held except at the largest circuit, Jt = 0.7 with 408 two-qubit gates.",
        "Bu and co-authors, at the Wuhan Institute of Physics and Mathematics with collaborators in Guangzhou, Singapore and Beijing, ran deep single-qubit sequences on one calcium-43 ion driven by microwaves. They used a trigonometric form of QSP (an R_z(x) signal with two free angles per layer) and approximated a step, written as (2/π) arctan(100x), as well as SELU and ReLU functions, with up to 360 layers. They report that the measured error fell as layers were added until about 180 layers and then rose, which they attribute to operational and dephasing errors, dephasing dominating at depth (measured coherence time 16.5 ms), so the best depth was finite. They describe this as the first experimental deep QSP demonstration; that is the authors’ claim.",
      ],
      table: {
        caption: "QSP hardware demonstrations opened for this page. All figures are the authors’ reported values.",
        headers: ["Paper (arXiv date)", "Device", "Task", "Size", "Reported outcome"],
        rows: [
          ["Kikuchi et al., March 2023 (version dated 27 Sep 2023)", "Quantinuum H1-1, trapped ¹⁷¹Yb⁺", "Ising chain, 3 sites, variational block-encoding (error 1.8 × 10⁻²)", "5 qubits; degree up to 14; up to 328 two-qubit gates", "Mitigated data agree with exact values up to Jt = 0.6"],
          ["Kikuchi et al., same paper", "Quantinuum H1-1", "Ising chain, 4 sites, exact LCU block-encoding compiled from 125 to 44 two-qubit gates", "7 qubits; degree up to 8; up to 408 two-qubit gates", "Agreement except at Jt = 0.7, the largest circuit"],
          ["Bu et al., 28 Feb 2025", "Single trapped ⁴³Ca⁺ ion", "Step, SELU and ReLU approximations by trigonometric QSP", "1 qubit; 15 to 360 layers; 10⁵ trials per point", "Step error (MSE) 2.8 × 10⁻² at 30 layers, 2.5 × 10⁻³ at 120, 1.9 × 10⁻³ at 240, 5.5 × 10⁻³ at 360"],
        ],
      },
      after: [
        "What these show: QSP phase sequences behave as designed on real qubits at modest depth, and the degree that minimises total error is finite once noise is included. What they do not show: any advantage over classical simulation (a four-site chain is trivial classically), QSP at the degrees fault-tolerant resource estimates assume, or a block-encoding of a large physical Hamiltonian. The single-ion work has no block-encoding at all; its signal is a plain rotation.",
      ],
    },
    {
      heading: "Open questions and how to read claims about QSP",
      body: [
        "Single-qubit QSP is well understood: the reachable polynomials are characterised and phases can be computed for degrees in the thousands. What is unsettled sits around it: how cheaply the surrounding pieces can be built, and how the method behaves on noisy or partially corrected hardware.",
      ],
      bullets: [
        "Block-encoding cost: for chemistry and materials, the normalisation λ and the gate cost of each block-encoding usually dominate; improving them matters more than the phase sequence.",
        "Noise-aware degree choice: both hardware papers found an optimal finite depth. How to choose polynomials that trade approximation error against gate noise in general is still being studied.",
        "Readout: QSP produces a transformed state or block, not a number. Estimating an expectation value to precision ε still costs repetitions or amplitude estimation, which can erase gains.",
        "Reading news: a claim that QSP “ran on hardware” usually means a single qubit or a few-qubit block-encoding. Check the degree, the number of system qubits, whether the block-encoding was exact or variational, and whether error mitigation was used.",
        "Reading resource estimates: a quoted query count is a number of block-encoding uses. Multiply by the block-encoding’s own gate cost, and check λ, before comparing with Trotter estimates.",
        "Reading phase lists: before using a published list, confirm its convention (Wx, Wz, reflection) and check a few values by forward simulation, as in the code listing above.",
      ],
    },
  ],
  refs: [
    { title: "The methodology of resonant equiangular composite quantum gates", url: "https://arxiv.org/abs/1603.03996", publisher: "arXiv (G. H. Low, T. J. Yoder, I. L. Chuang); Physical Review X DOI 10.1103/PhysRevX.6.041067", note: "Opened 24 December 2026. Abstract page: checked the authors, the 13 March 2016 submission, the Physical Review X DOI, and the abstract’s claims on phase-controlled primitive gates of equal angle θ, the full characterisation of achievable responses, the shortest-sequence decomposition, optimal approximation for a fixed length and the link to discrete-time signal processing." },
    { title: "Optimal Hamiltonian Simulation by Quantum Signal Processing", url: "https://arxiv.org/abs/1606.02685", publisher: "arXiv (G. H. Low, I. L. Chuang); Physical Review Letters DOI 10.1103/PhysRevLett.118.010501", note: "Opened 24 December 2026. Abstract page: checked the 8 June 2016 submission, the Physical Review Letters DOI, the query complexity O(td‖H‖max + log(1/ε)/log log(1/ε)) for d-sparse H, the statement that it matches lower bounds in all parameters, and the three-step encode, transform and project description." },
    { title: "Quantum singular value transformation and beyond: exponential improvements for quantum matrix arithmetics", url: "https://arxiv.org/abs/1806.01838", publisher: "arXiv (A. Gilyén, Y. Su, G. H. Low, N. Wiebe)", note: "Opened 24 December 2026. Abstract page: checked the 5 June 2018 submission, the authors, polynomial transformations of the singular values of a block of a unitary, the applications listed (fractional queries, singular value estimation, principal component regression) and the lower bound that the abstract says often gives optimal results." },
    { title: "A Grand Unification of Quantum Algorithms", url: "https://arxiv.org/pdf/2105.02859", publisher: "arXiv (J. M. Martyn, Z. M. Rossi, A. K. Tan, I. L. Chuang); PRX Quantum 2, 040203 (2021)", note: "Opened 24 December 2026. Full text, and the abstract page for the PRX Quantum 2, 040203 journal reference: checked Eqs. 1–3 and the footnote naming the Wx convention, the three conditions of Theorem 1, Poly(a) = ⟨+|U|+⟩ and the statement that such real polynomials can be accurately approximated, the remark on W(±1), the reflection relation Eq. 14, the NMR and BB1 history remarks and the O((1/Δ) log(1/ε)) sign-approximation degree." },
    { title: "Product Decomposition of Periodic Functions in Quantum Signal Processing", url: "https://arxiv.org/abs/1806.10236", publisher: "arXiv (J. Haah); Quantum DOI 10.22331/q-2019-10-07-190", note: "Opened 24 December 2026. Abstract page: checked the 26 June 2018 submission, the Quantum DOI, the O(N³ polylog(N/ε)) running time in the random-access memory model and the remark that earlier claims assumed a strong arithmetic model without a stability analysis." },
    { title: "Efficient phase-factor evaluation in quantum signal processing", url: "https://arxiv.org/abs/2002.11649", publisher: "arXiv (Y. Dong, X. Meng, K. B. Whaley, L. Lin); Physical Review A DOI 10.1103/PhysRevA.103.042419", note: "Opened 24 December 2026. Abstract page: checked the 26 February 2020 submission, the Physical Review A DOI, that earlier methods needed variable-precision arithmetic, the optimisation method in double precision, the three demonstrations (Hamiltonian simulation, eigenvalue filtering, linear systems) and degree above 10,000 with error below 10⁻¹²." },
    { title: "Finding Angles for Quantum Signal Processing with Machine Precision", url: "https://arxiv.org/abs/2003.02831", publisher: "arXiv (R. Chao, D. Ding, A. Gilyén, C. Huang, M. Szegedy)", note: "Opened 24 December 2026. Abstract page: checked the 5 March 2020 submission, the authors, the halving (algebraic uniqueness theorem) and capitalisation components, double-precision arithmetic and more than 3,000 angles within 5 minutes." },
    { title: "Realization of quantum signal processing on a noisy quantum computer", url: "https://arxiv.org/pdf/2303.05533", publisher: "arXiv (Y. Kikuchi, C. Mc Keever, L. Coopmans, M. Lubasch, M. Benedetti; Quantinuum and RIKEN)", note: "Opened 24 December 2026. Full text (dated 27 September 2023): checked the Quantinuum and RIKEN affiliations, H1-1 with ¹⁷¹Yb⁺ ions, 20 qubits and all-to-all connectivity, the 3-site (5-qubit) and 4-site (7-qubit) runs, phases from pyqsp, maximum degrees 14 and 8, two-qubit gate counts 98, 328 and 408, the block-encoding error 1.8 × 10⁻² and the 125-to-44 compilation, the mitigation method and agreement up to Jt = 0.6 and except at Jt = 0.7." },
    { title: "Exploring experimental limit of deep quantum signal processing using a trapped-ion simulator", url: "https://arxiv.org/pdf/2502.20199", publisher: "arXiv (J.-T. Bu, L. Zhang, Z. Yu, J.-B. Wang and co-authors, M. Feng)", note: "Opened 24 December 2026. Full text (dated 28 February 2025): checked the affiliations, the single ⁴³Ca⁺ ion with microwave drive, the trigonometric QSP form with two angles per layer, the STEP ((2/π) arctan(100x)), SELU and ReLU targets, 15 to 360 layers, 10⁵ trials per point, the Table I errors, the rise beyond 180 layers attributed to operational and dephasing errors, the 16.5 ms coherence time and the first-realisation claim." },
    { title: "pyqsp: Python package for quantum signal processing", url: "https://github.com/ichuang/pyqsp", publisher: "GitHub (I. Chuang and contributors)", note: "Opened 24 December 2026. README: checked the default laurent method (based on arXiv 2003.02831, divide and conquer, can become unstable at high degree), the sym_qsp method (quasi-Newton, symmetric protocols, based on arXiv 2002.11649 and QSPPACK, recommended for new users, Wx convention and default basis only), the Wx and Wz conventions and the built-in targets." },
  ],
};
