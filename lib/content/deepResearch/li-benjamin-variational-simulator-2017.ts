import type { DeepProfile } from "../deepTypes";

export const liBenjaminVariationalSimulator2017Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "The 2016 equation of motion in the paper’s own symbols, and the form that replaced it",
      body: [
        "Li and Benjamin start from a trial state |Ψ(λ)⟩ = R_Nv(λ_Nv) ⋯ R₁(λ₁)|0̄⟩ and ask how the angles λₖ should change so that |Ψ⟩ follows the Schrödinger equation i ∂|Ψ⟩/∂t = H|Ψ⟩ as closely as the circuit allows. Their main derivation uses the Lagrangian L = ⟨Ψ|(i ∂/∂t − H)|Ψ⟩. Requiring the action to be stationary gives Σ_q M_kq λ̇_q = V_k, with M_kq = iη ⟨∂ₖΨ|∂_qΨ⟩ + h.c. and V_k = η ⟨∂ₖΨ|H|Ψ⟩ + h.c. For this principle η = 1, which makes M real and antisymmetric. The paper adds that McLachlan’s principle, which minimises the distance between the true velocity −iH|Ψ⟩ and the velocity the circuit can produce, gives the same equation with η = −i.",
        "Putting η = −i into those definitions turns M into 2 Re⟨∂ₖΨ|∂_qΨ⟩ and V into 2 Im⟨∂ₖΨ|H|Ψ⟩. Dropping the common factor 2, this is the pair now usually written A θ̇ = C, with A the real part of the overlap matrix of tangent vectors and C the imaginary part of their overlap with H|Ψ⟩. Yuan, Endo, Zhao, Li and Benjamin showed in their 2019 paper that this McLachlan form needs one more ingredient: because two states that differ only by a global phase are physically identical but have different derivatives, the raw equation can chase a phase that does not matter. Their corrected version adds ⟨∂ᵢφ|φ⟩⟨∂ⱼφ|φ⟩ to A and i⟨∂ᵢφ|φ⟩⟨H⟩ to C. They also note that the real-parameter Lagrangian form uses the imaginary part of the overlap matrix, whose diagonal is zero, and call it more likely to be singular.",
        "On the measurement side the paper’s contribution is concrete. If each gate’s derivative is written as dRₖ/dλₖ = Σᵢ f_k,i Rₖ σ_k,i with Pauli operators σ_k,i, every entry of M and V becomes a sum of real numbers of the form a Re(e^(iθ)⟨0̄|U|0̄⟩). One circuit measures any of them: an ancilla prepared in (|0⟩ + e^(iθ)|1⟩)/√2 controls the inserted Paulis, and its ⟨X⟩ is the answer. The paper counts N_c = N_v²N_d² + N_vN_dN_H such circuits per time step, where N_d is the number of terms in each gate’s derivative and N_H the number of Pauli terms in H,.",
      ],
      bullets: [
        "Algorithm error from the trial state: the circuit cannot reach the true state, so each step loses a little.",
        "Algorithm error from integration: Euler or Runge–Kutta steps of finite size.",
        "Implementation error from shot noise: each entry is an average of N_r single-shot ±1 outcomes.",
        "Implementation error from machine noise: gate, idle and readout faults bias every entry.",
      ],
    },
    {
      heading: "One qubit and one angle: what the McLachlan rule does when the circuit cannot keep up",
      body: [
        "The smallest case that shows the idea, chosen for this page, is one qubit under H = (X + Z)/√2, started in |0⟩, with a trial circuit that can only rotate about the x axis: |φ(θ)⟩ = e^(−iθX)|0⟩ = cos θ|0⟩ − i sin θ|1⟩. The true evolution rotates about the tilted axis (1, 0, 1)/√2, so this circuit can never follow it exactly. The question is what the equation picks.",
        "Step 1, the tangent vector: ∂θ|φ⟩ = −iX|φ⟩ = −sin θ|0⟩ − i cos θ|1⟩. Its norm squared is 1, so A = 1 for every θ. Step 2, the phase term: ⟨∂θφ|φ⟩ = −sin θ cos θ + sin θ cos θ = 0, so the Yuan correction vanishes here. Step 3, the right-hand side: ⟨∂θφ|X|φ⟩ = i and ⟨∂θφ|Z|φ⟩ = −sin 2θ, so ⟨∂θφ|H|φ⟩ = (i − sin 2θ)/√2 and C = Im of that = 1/√2 at every angle. Step 4, the solution: θ̇ = C/A = 1/√2 ≈ 0.7071, a constant. The McLachlan rule keeps exactly the x-component of the true rotation and throws the z-component away.",
        "Step 5, the paper’s Lagrangian form on the same circuit: with one real angle, M is a 1 × 1 antisymmetric matrix, so M = 0, while V = −Re⟨∂θφ|H|φ⟩ = sin 2θ/√2. At θ = 0 the equation reads 0 · θ̇ = 0 and fixes nothing; at θ = 0.3 it reads 0 · θ̇ = 0.3993, which has no solution. This is the singularity Yuan and colleagues warned about, in its simplest form. Step 6: the part of the true velocity −iH|φ⟩ outside the tangent direction has norm 0.7071 at t = 0, as large as the part kept.",
      ],
      table: {
        caption: "Exact evolution against the McLachlan path θ(t) = t/√2 for the one-qubit example (this page’s calculation, 29 December 2026). Fidelity is |⟨ψ_exact|φ⟩|².",
        headers: ["Time t", "Fidelity", "⟨Z⟩ exact", "⟨Z⟩ variational"],
        rows: [
          ["0.5", "0.98602", "0.77015", "0.76024"],
          ["1.0", "0.84031", "0.29193", "0.15594"],
          ["π/2 ≈ 1.571", "0.50000", "0.00000", "−0.60570"],
          ["2.0", "0.33519", "0.17318", "−0.95136"],
          ["π ≈ 3.142", "0.36687", "1.00000", "−0.26626"],
        ],
      },
      after: [
        "The exact ⟨Z⟩ follows 0.5 + 0.5 cos 2t and returns to 1 at t = π; the variational one follows cos(√2 t) and never comes back. The equation picks the best direction the circuit offers but cannot invent missing ones, which is why the paper’s test uses a circuit that contains the exact solution.",
      ],
    },
    {
      heading: "The paper’s three-spin ring, traced by hand at t = 0",
      body: [
        "The paper’s test is a ring of three spins with H_Z = −J(Z₁Z₂ + Z₂Z₃ + Z₃Z₁), H_X = −B(X₁ + X₂ + X₃), J = B = 1/2, a trial state e^(iλ₂H_X)e^(iλ₁H_Z)|Φ(0)⟩ and a cluster state as the start: the state with Z_(j−1) X_j Z_(j+1) = +1 for each spin j, made by controlled-phase gates on neighbours of |+++⟩. This page re-derives the first step by hand and checks it in NumPy. The eight energies of H, computed for this page, are −2, −√3, 0 (three times), 1 (twice) and √3.",
        "Step 1: on a ring of three, the two neighbours of spin k are the other two spins, so the stabiliser condition reads X_k|Φ⟩ = Z_iZ_j|Φ⟩ for the pair {i, j} not containing k. Summing over k gives H_X|Φ⟩ = (B/J) H_Z|Φ⟩, and with J = B the two parts of the Hamiltonian act identically on the starting state. Step 2: with both angles at zero the tangent vectors are iH_Z|Φ⟩ and iH_X|Φ⟩, which are therefore the same vector. Step 3: ⟨H_Z²⟩ = J²(3 + 2ΣZZ) averaged over the cluster state is 3J² = 0.75, because every single ZZ pair averages to zero there; the same holds for ⟨H_X²⟩ and ⟨H_ZH_X⟩. So A is the 2 × 2 matrix with every entry 0.75, which has rank one. Step 4: H|Φ⟩ = 2H_Z|Φ⟩, so C₁ = Im(−i⟨H_ZH⟩) = −1.5 and likewise C₂ = −1.5. Step 5: the equation 0.75(λ̇₁ + λ̇₂) = −1.5 fixes only the sum, λ̇₁ + λ̇₂ = −2. The pseudo-inverse picks the smallest solution, λ̇₁ = λ̇₂ = −1. Step 6: ⟨H_Z⟩ = ⟨H_X⟩ = 0 on this state, so the global-phase terms vanish at t = 0.",
        "Step 7, the paper’s Lagrangian form at the same point: its M uses the imaginary part of the overlaps, and every overlap above is real, so M = 0; its V uses the real part of ⟨∂ₖΨ|H|Ψ⟩, which is zero. The equation is 0 = 0 and the angles never move. The paper does not give starting angles for this test, so this page cannot tell how the authors avoided that point; what it shows is that the singular matrix the paper itself warns about in Section VI (M⁽⁰⁾ must not be singular) is not hypothetical. The listing below reproduces Steps 3 to 5 and the extrapolation numbers used later.",
      ],
      code: {
        caption: "The three-spin ring at t = 0, and two-point extrapolation under a toy depolarising model. Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3. Output: A = [[0.75, 0.75], [0.75, 0.75]], C = [−1.5, −1.5]; pseudo-inverse λ̇ = [−1.0, −1.0]; 100 gates: raw error 0.0952, extrapolated 0.009; 200 gates: 0.1814 and 0.0328; 500 gates: 0.3936 and 0.1548.",
        lines: ["import numpy as np", "I, X, Z = np.eye(2), np.array([[0, 1], [1, 0]]), np.diag([1, -1])", "def op(P, k):                      # Pauli P on spin k of 3", "    m = [I, I, I]; m[k] = P", "    return np.kron(np.kron(m[0], m[1]), m[2])", "HZ = -0.5 * sum(op(Z, k) @ op(Z, (k + 1) % 3) for k in range(3))", "HX = -0.5 * sum(op(X, k) for k in range(3))", "H = HZ + HX", "cz = lambda a, b: np.diag([-1 if (s >> 2 - a) & 1 and (s >> 2 - b) & 1 else 1 for s in range(8)])", "phi = cz(0, 1) @ cz(1, 2) @ cz(2, 0) @ np.ones(8) / np.sqrt(8)   # 3-spin ring cluster state", "d = [1j * HZ @ phi, 1j * HX @ phi]  # tangent vectors at lambda = (0, 0)", "A = np.array([[np.vdot(a, b).real for b in d] for a in d])", "C = np.array([np.vdot(a, H @ phi).imag for a in d])", "print('A =', A.round(4).tolist(), ' C =', C.round(4).tolist())", "print('pseudo-inverse lambda_dot =', (np.linalg.pinv(A) @ C).round(4).tolist())", "for N in (100, 200, 500):           # two-point extrapolation, eps = 1e-3", "    E1, E2 = 0.999 ** N, 0.998 ** N", "    print(N, 'gates: raw error', round(1 - E1, 4), ' extrapolated error', round(1 - (2 * E1 - E2), 4))"],
      },
    },
    {
      heading: "Re-running the three-spin test without noise: corrected, uncorrected and Trotter",
      body: [
        "The paper states that its two-angle circuit can match the true state exactly for the right angles. This page tested that by integrating three versions of the equation with fourth-order Runge–Kutta at step 2π × 10⁻³ from λ = (0, 0), with no shot or gate noise, and comparing with exact evolution up to the paper’s T = 4π. The McLachlan form with the Yuan phase correction stays within a trace distance of 5 × 10⁻⁵, which is integration error; at t = 4π it has reached λ ≈ (−0.184, −21.558). The same form without the phase correction loses the state almost at once. The Lagrangian form from λ = (0, 0) stays at the initial state, so its column is simply the distance between the initial and the exact state.",
        "For a baseline the page used a first-order Trotter circuit (an H_Z slice then an H_X slice) and its symmetric second-order version, with the step closest to the paper’s optimised 2π × 10^(−1.4) ≈ 0.2501 that lands a whole number of steps on each time. These Trotter numbers are noise-free, so they show only the Trotter error; in the paper the step was tuned to balance that error against gate noise.",
      ],
      table: {
        caption: "Trace distance to the exact state for the paper’s three-spin ring, all noise-free (this page’s simulation, 29 December 2026). N is the number of Trotter steps.",
        headers: ["Time", "McLachlan, phase-corrected", "McLachlan, no correction", "Lagrangian form from λ = 0", "First-order Trotter (N)", "Second-order Trotter"],
        rows: [
          ["π/2", "8.6 × 10⁻⁶", "0.786", "0.409", "0.043 (7)", "0.006"],
          ["π", "7.1 × 10⁻⁶", "0.982", "0.746", "0.062 (13)", "0.015"],
          ["2π", "4.7 × 10⁻⁵", "0.321", "0.994", "0.031 (26)", "0.030"],
          ["3π", "4.8 × 10⁻⁵", "0.785", "0.578", "0.072 (38)", "0.043"],
          ["4π", "5.0 × 10⁻⁵", "0.875", "0.224", "0.064 (51)", "0.056"],
        ],
      },
      after: [
        "Two things follow. First, with the right equation the paper’s claim checks out: the two-angle circuit tracks the ring to integration accuracy, while Trotter at the paper’s step already has distances of 0.03 to 0.07 before any gate noise. Second, the choice of variational principle is not a detail. The same circuit and the same measured quantities give an exact simulation or a useless one depending on whether the phase correction is included and which principle is used.",
        "Gate noise widens the gap. The Trotter run to 4π has 51 steps of three ZZ rotations, 153 in all; if each were one two-qubit gate failing with probability 0.1 %, a fault-free run would have probability 0.999¹⁵³ ≈ 0.858. The variational circuit has one layer whatever the time.",
      ],
    },
    {
      heading: "Uneven noise as a clock error, and what two error levels buy back",
      body: [
        "The paper’s Section VII argument is that noise which multiplies every measured entry by one common factor cancels in λ̇ = M⁻¹V. This page checked the cancellation directly: at λ = (0.3, 0.7), scaling all of M and V by 0.9 returns λ̇ = (−1.762813, 0.025411), identical to the noiseless value. Uneven noise is different, and for a two-angle circuit it has a simple effect. If the circuits for M lose a fraction and those for V lose a different fraction, then λ̇ is multiplied by f_V/f_M, so the angles run at the wrong speed. The simulation becomes a clock error.",
        "To make this concrete, this page assumed, as an illustration only, that each M circuit contains 20 and each V circuit 30 gate-equivalents, each failing with probability ε = 10⁻³ and fully scrambling the ancilla when it does (a global depolarising model, which makes the paper’s Eq. 28 exact apart from higher orders). Then f_M = 0.999²⁰ = 0.980189, f_V = 0.999³⁰ = 0.970431, and the clock runs at 0.990045 of the true speed. Applying the paper’s two-level extrapolation to each entry, 2f(r = 1) − f(r = 2), gives f_M = 0.99962677 and f_V = 0.99915398, a speed of 0.99952703: the clock error falls from 1.0 % to 0.047 %.",
      ],
      table: {
        caption: "Trace distance to the exact state for the phase-corrected McLachlan run when M and V are attenuated by different illustrative factors (this page’s simulation, 29 December 2026; no shot noise).",
        headers: ["Time", "Noiseless", "Uneven attenuation, raw", "After two-level extrapolation", "Improvement factor"],
        rows: [
          ["π/2", "8.6 × 10⁻⁶", "0.0271", "0.00129", "21"],
          ["π", "7.1 × 10⁻⁶", "0.0541", "0.00257", "21"],
          ["2π", "4.7 × 10⁻⁵", "0.108", "0.00515", "21"],
          ["3π", "4.8 × 10⁻⁵", "0.162", "0.00772", "21"],
          ["4π", "5.0 × 10⁻⁵", "0.215", "0.0103", "21"],
        ],
      },
      after: [
        "The raw error grows in proportion to time, as a clock error should, reaching 0.215 at 4π; extrapolation cuts it by a factor of about 21 at every time, which is the ratio of the two clock errors. The toy is generous: real noise is not exactly depolarising, the entries come from many circuits rather than two families, and shot noise is left out.",
      ],
    },
    {
      heading: "How far a straight line through r = 1 and r = 2 can be trusted",
      body: [
        "The paper’s Eq. (28) keeps the noisy value only to first order in the error factor r, and the authors say plainly that higher-order terms cannot be ignored once N_gε approaches one. To see what that means in numbers, this page took the simplest model consistent with Eq. (28): a circuit of N gates, each failing with probability rε, and an observable whose ideal value is 1 and which is scrambled by any fault. Then ⟨X⟩(r) = (1 − rε)^N exactly. The linear estimate from the paper’s two points is 2⟨X⟩(1) − ⟨X⟩(2). The page also computed a least-squares line through the three factors 1, 1.5 and 2 shown in the paper’s Fig. 4(a), and a quadratic through the same three points, which is Richardson extrapolation of second order.",
      ],
      table: {
        caption: "Error (ideal minus estimate) of zero-error estimates, ε = 10⁻³, toy depolarising model with ideal value 1 (this page’s calculation, 29 December 2026; exact data, no shot noise).",
        headers: ["Gates N", "Nε", "Raw error", "Line through r = 1, 2", "Least-squares line, r = 1, 1.5, 2", "Quadratic through r = 1, 1.5, 2"],
        rows: [
          ["10", "0.01", "0.00996", "0.000089", "0.000093", "0.0000004"],
          ["50", "0.05", "0.0488", "0.00234", "0.00243", "0.0000558"],
          ["100", "0.10", "0.0952", "0.00898", "0.00934", "0.000435"],
          ["200", "0.20", "0.181", "0.0328", "0.0340", "0.00316"],
          ["500", "0.50", "0.394", "0.155", "0.160", "0.0360"],
          ["1,000", "1.00", "0.632", "0.400", "0.409", "0.172"],
          ["2,000", "2.00", "0.865", "0.748", "0.757", "0.531"],
        ],
      },
      after: [
        "At 100 gates and ε = 10⁻³ the two-point line shrinks the error about tenfold, from 0.095 to 0.009. At 500 gates it shrinks it only by a factor of about 2.5, and at Nε = 1 by less than 1.6. That matches the paper’s estimate of hundreds of gates at 10⁻³ to 10⁻⁴: at ε = 10⁻⁴ the same table applies with ten times as many gates. A third point on a straight line does not reduce the bias; the quadratic does, at a price in variance.",
        "That variance price is fixed by the weights each method gives to the measured points. The two-point line uses weights (2, −1), so with equal shots per point its variance is 2² + 1² = 5 times that of one point, a standard deviation √5 ≈ 2.24 times larger. The least-squares line through 1, 1.5 and 2 has weights (1.833, 0.333, −1.167) and a variance factor 4.83, spread over three points. The quadratic has weights (6, −8, 3) and a variance factor 109. This is consistent with the paper raising its shots per circuit from 10⁴ to 10⁶ when extrapolation was switched on: the single-shot spread of a ±1 outcome is at most 1, so the standard error per circuit falls from 0.01 to 0.001.",
      ],
    },
    {
      heading: "The measurement bill for the paper’s own settings",
      body: [
        "The paper gives a formula for circuits per step and the numbers needed to evaluate it for its test, so this page did the arithmetic. With N_v = 2 angles, N_d = 3 (each gate’s generator, H_Z or H_X, has three Pauli terms) and N_H = 6, the formula gives 2² × 3² + 2 × 3 × 6 = 72 circuits per evaluation of λ̇. The shot-noise runs used a time step of 2π × 10⁻⁴, so reaching T = 4π takes 20,000 steps, and fourth-order Runge–Kutta evaluates λ̇ four times per step.",
      ],
      bullets: [
        "Without extrapolation: 20,000 steps × 4 evaluations × 72 circuits × 10⁴ shots ≈ 5.8 × 10¹⁰ circuit repetitions.",
        "With two-level extrapolation at 10⁶ shots: 20,000 × 4 × 72 × 2 × 10⁶ ≈ 1.2 × 10¹³ repetitions.",
      ],
      after: [
        "At, say, ten thousand circuit repetitions per second, an illustrative rate, the first figure is about 67 days of continuous running and the second about 36.5 years. The method moves cost from circuit depth into repetitions, and the move is steep. Their cost estimate, Eq. (26), grows as the fifth power of the simulated time. Barison, Vicentini and Carleo’s 2021 projected method was motivated by exactly this, aiming for a cost per step linear rather than quadratic in the number of angles.",
      ],
    },
    {
      heading: "What later papers kept, changed or tested",
      body: [
        "The paper’s two ideas were followed up by overlapping groups, several including one or both authors. The table lists the follow-ups opened for this page with what each reported; all numbers are the authors’ own.",
      ],
      table: {
        caption: "Follow-up work on the two halves of the paper, as reported in the papers opened on 29 December 2026.",
        headers: ["Year", "Authors", "What they did", "Reported numbers"],
        rows: [
          ["2017 (preprint Dec 2016)", "Temme, Bravyi, Gambetta (IBM)", "Independent proposal of extrapolation to zero noise by Richardson’s method, plus probabilistic error cancellation", "Numerical study; no hardware"],
          ["2018 (preprint Dec 2017)", "Endo, Benjamin, Li", "Exponential extrapolation; error effects measured to build mitigation circuits; combined with quasi-probability methods", "Exact simulations up to 19 qubits on a SWAP-test circuit"],
          ["2019 (preprint May 2018)", "Kandala, Temme, Córcoles, Mezzacapo, Chow, Gambetta (IBM)", "First hardware zero-noise extrapolation, by stretching pulses, on a superconducting processor", "H₂ on 2 qubits, LiH on 4; Heisenberg model with 68 angles at depth 5; gains up to depth 5 versus depth 2 unmitigated"],
          ["2019 (preprint Apr 2018)", "McArdle, Jones, Endo, Li, Benjamin, Yuan", "Same variational machinery for imaginary time, to find ground states", "Ground states of H₂ and LiH in simulation"],
          ["2019 (preprint Dec 2018)", "Yuan, Endo, Zhao, Li, Benjamin", "Compared variational principles; McLachlan with phase correction recommended; mixed states and open systems", "Two-qubit Ising model with amplitude damping tracked within 10⁻²"],
          ["2019 preprint", "Chen, Gong, Xu and others (USTC, Oxford)", "Real-time variational dynamics on hardware, used for an adiabatic sweep", "12-qubit chip, up to 4 used; final 3-spin ground-state fidelity 98.9 %"],
          ["2020", "Giurgica-Tiron, Hindy, LaRose, Mari, Zeng", "Noise scaling at gate level by unitary folding and parameter scaling", "Errors reduced 18 to 24 times in their benchmarks"],
          ["2021 (preprint Jan 2021)", "Barison, Vicentini, Carleo", "Projected variational dynamics, equivalent to McLachlan for small steps", "Cost per step linear in the number of angles (authors’ claim)"],
        ],
      },
      after: [
        "The dynamics half was refined in theory but stayed small on hardware, while the extrapolation half moved quickly into experiments and software. The reviews by Endo, Cai, Benjamin and Yuan (2021) and Cai and colleagues (2023) treat both topics side by side.",
      ],
    },
    {
      heading: "What the paper is credited with, what it did not show, and what is still open",
      body: [
        "Three attributions are common and need care. The paper is often described as the McLachlan variational simulator; its main derivation is the Lagrangian time-dependent variational principle, with McLachlan’s principle mentioned as giving the same form, and the McLachlan version with phase correction is due to Yuan and colleagues in 2019. The paper is also sometimes credited alone with zero-noise extrapolation; the IBM preprint came eight days later and the authors themselves describe the two as consistent, so joint credit is accurate. And the factor of ten over Trotter is sometimes quoted as a general speedup; it is one simulated three-spin test at one error rate, against a first-order formula, with a circuit known to contain the answer.",
        "What the paper did not show: any run on hardware, any system larger than three spins, any test where the circuit cannot represent the exact state, or any comparison with classical methods, which solve this model instantly.",
      ],
      bullets: [
        "How deep must a fixed circuit be to follow a given system for a given time? Later numerical work suggests it grows quickly with size, which limits the advantage over Trotter.",
        "Can the measurement cost be brought down far enough to make long simulations practical, through cheaper equations, measurement grouping or closed-form metrics?",
        "How far can zero-noise extrapolation go before its bias and variance overwhelm the signal? The 2023 review of error mitigation lists this exponential cost as a basic limit of all such methods.",
      ],
    },
  ],
  refs: [
    {
      title: "Efficient variational quantum simulator incorporating active error minimisation (arXiv:1611.09301)",
      url: "https://arxiv.org/abs/1611.09301",
      publisher: "arXiv (Physical Review X 7, 021050, 2017)",
      note: "Opened 29 December 2026. Abstract page: title, authors Ying Li and Simon C. Benjamin, first submission 28 November 2016, version 5 of 19 June 2017, DOI 10.1103/PhysRevX.7.021050, and the abstract.",
    },
    {
      title: "Efficient variational quantum simulator incorporating active error minimisation, full text",
      url: "https://arxiv.org/pdf/1611.09301",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Full text read: Oxford affiliation, Eqs. (2) to (6) and the η convention with the remark on McLachlan’s principle, the Fig. 2 ancilla circuit, the circuit count formula, the Section VII homogeneous-noise argument, Eq. (28), Pauli error boosting and twirling, the hundreds-of-gates estimate, the Section VIII Ising test (J = B = 1/2, two angles, 0.1 % two-qubit error, Trotter step 2π × 10^(−1.4), N_r = 10⁴ and 10⁶), the factor-of-ten statement, Appendix D’s r = 1 and 2, and the note added on Temme and colleagues.",
    },
    {
      title: "Error mitigation for short-depth quantum circuits (arXiv:1612.02058)",
      url: "https://arxiv.org/abs/1612.02058",
      publisher: "arXiv (Physical Review Letters 119, 180509, 2017)",
      note: "Opened 29 December 2026. Checked authors Temme, Bravyi and Gambetta, first submission 6 December 2016, the DOI, and the abstract’s two methods: Richardson-style extrapolation to zero noise and quasi-probability resampling.",
    },
    {
      title: "Theory of variational quantum simulation (arXiv:1812.08767), full text",
      url: "https://arxiv.org/pdf/1812.08767v4.pdf",
      publisher: "arXiv (Quantum 3, 191, 2019)",
      note: "Opened 29 December 2026. Also opened the abstract page arXiv 1812.08767v4, which gives the authors Yuan, Endo, Zhao, Li and Benjamin, first submission 20 December 2018 and journal reference Quantum 3, 191 (2019). Full text read: Eq. (12) with the real part of A and imaginary part of C, the phase-corrected Eqs. (13) and (14), the statement that McLachlan’s principle is the most appropriate, the remark that the real-parameter time-dependent principle uses a matrix with zero diagonal that is more likely to be singular, and the amplitude-damping test within 10⁻².",
    },
    {
      title: "Variational ansatz-based quantum simulation of imaginary time evolution (arXiv:1804.03023)",
      url: "https://arxiv.org/abs/1804.03023",
      publisher: "arXiv (npj Quantum Information 5, 75, 2019)",
      note: "Opened 29 December 2026. Checked authors McArdle, Jones, Endo, Li, Benjamin and Yuan, submission 9 April 2018, journal reference, and the abstract’s application to H₂ and LiH ground states.",
    },
    {
      title: "Extending the computational reach of a noisy superconducting quantum processor (arXiv:1805.04492)",
      url: "https://arxiv.org/pdf/1805.04492",
      publisher: "arXiv (Nature, 2019, DOI 10.1038/s41586-019-1040-7)",
      note: "Opened 29 December 2026. Full text read: authors Kandala, Temme, Córcoles, Mezzacapo, Chow and Gambetta; pulse stretching with factors such as c = 1 and 1.5; Richardson extrapolation; H₂ on 2 qubits and LiH on 4; Heisenberg model with 68 angles at depth 5; citations of Li and Benjamin as ref. 5 and Temme and colleagues as ref. 4.",
    },
    {
      title: "Practical Quantum Error Mitigation for Near-Future Applications (arXiv:1712.09271)",
      url: "https://arxiv.org/abs/1712.09271",
      publisher: "arXiv (Physical Review X 8, 031027, 2018)",
      note: "Opened 29 December 2026. Checked authors Endo, Benjamin and Li, submission 26 December 2017, DOI, and the abstract: exponential extrapolation, measured error effects, Clifford-gate insertion and simulations up to 19 qubits.",
    },
    {
      title: "Demonstration of Adiabatic Variational Quantum Computing with a Superconducting Quantum Coprocessor (arXiv:1905.03150)",
      url: "https://arxiv.org/pdf/1905.03150",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Full text read: USTC and Oxford authors, 12-qubit device with up to 4 qubits used, dθ/dt = M⁻¹V with Hadamard-test estimates, readout correction but no extrapolation, two-spin eigenstate fidelities 98.8 % to 99.6 % and final three-spin fidelity 98.9 %.",
    },
    {
      title: "Digital zero noise extrapolation for quantum error mitigation (arXiv:2005.10921)",
      url: "https://arxiv.org/abs/2005.10921",
      publisher: "arXiv (IEEE QCE 2020)",
      note: "Opened 29 December 2026. Checked authors Giurgica-Tiron, Hindy, LaRose, Mari and Zeng, submission 21 May 2020, DOI 10.1109/QCE49297.2020.00045, and the abstract’s unitary folding, parameter noise scaling and 18 to 24 times error reduction.",
    },
    {
      title: "An efficient quantum algorithm for the time evolution of parameterized circuits (arXiv:2101.04579)",
      url: "https://arxiv.org/abs/2101.04579",
      publisher: "arXiv (Quantum, 2021, DOI 10.22331/q-2021-07-28-512)",
      note: "Opened 29 December 2026. Checked authors Barison, Vicentini and Carleo, submission 12 January 2021, and the abstract’s claims of equivalence to McLachlan’s principle for small steps and linear scaling in the number of parameters.",
    },
    {
      title: "Quantum Error Mitigation (arXiv:2210.00921)",
      url: "https://arxiv.org/abs/2210.00921",
      publisher: "arXiv (Reviews of Modern Physics 95, 045005, 2023)",
      note: "Opened 29 December 2026. Checked the author list (Cai, Babbush, Benjamin, Endo, Huggins, Li, McClean, O’Brien), submission 3 October 2022, DOI, and the abstract’s survey of methods, hardware experiments and open problems.",
    },
    {
      title: "Hybrid quantum-classical algorithms and quantum error mitigation (arXiv:2011.01382)",
      url: "https://arxiv.org/abs/2011.01382",
      publisher: "arXiv (Journal of the Physical Society of Japan 90, 032001, 2021)",
      note: "Opened 29 December 2026. Checked authors Endo, Cai, Benjamin and Yuan, submission 2 November 2020, DOI 10.7566/JPSJ.90.032001, and the abstract’s joint review of hybrid algorithms and error mitigation.",
    },
  ],
};
