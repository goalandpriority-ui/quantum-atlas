import type { DeepProfile } from "../deepTypes";

export const variationalQuantumSimulation: DeepProfile = {
  checkedOn: "December 26, 2026",
  sections: [
    {
      heading: "From the Schrödinger equation to A θ̇ = C: what the 2016 and 2019 papers derived",
      body: [
        "Start from a trial state |φ(θ)⟩ with real angles θ₁, …, θ_N. If the angles change at rates θ̇ⱼ, the state moves with velocity Σⱼ θ̇ⱼ|∂ⱼφ⟩; the Schrödinger equation wants the velocity −iH|φ⟩. McLachlan’s principle minimises the squared distance between the two. Expanding it gives Σᵢⱼ θ̇ᵢθ̇ⱼ Re⟨∂ᵢφ|∂ⱼφ⟩ − 2Σᵢ θ̇ᵢ Im⟨∂ᵢφ|H|φ⟩ + ⟨H²⟩, a quadratic in θ̇. Setting its gradient to zero gives Σⱼ Aᵢⱼθ̇ⱼ = Cᵢ with Aᵢⱼ = Re⟨∂ᵢφ|∂ⱼφ⟩ and Cᵢ = Im⟨∂ᵢφ|H|φ⟩. Every quantity is real, so the solution keeps the angles real.",
        "Li and Benjamin’s 2016 paper (full text read for this page) derives its equations from a Lagrangian form of the time-dependent variational principle and notes that McLachlan’s principle leads to the same kind of linear system. Its main practical content is measurement: each coefficient is a sum of terms Re(e^(iθ)⟨0̄|U|0̄⟩) read off an ancilla prepared in (|0⟩ + e^(iθ)|1⟩)/√2 and measured in the |±⟩ basis after two controlled operations. It counts N_v²N_d² + N_vN_dN_H distinct circuits per step in its notation and pairs the simulator with extrapolation in deliberately amplified error rates, for example scale factors 1, 1.5 and 2, with Pauli twirling to make errors stochastic. Its numerical test was a three-spin Ising chain with J = B = 1/2, a two-angle ansatz, a cluster-state start and 0.1 % two-qubit depolarising error.",
        "Yuan et al. (2019) put three principles side by side. Dirac–Frenkel gives A θ̇ = −iC, whose solution is in general complex and leaves the set of real angles. The time-dependent variational principle gives a system built on the imaginary part of ⟨∂ᵢφ|∂ⱼφ⟩, whose diagonal is zero, so it is more often singular and can be unstable. McLachlan’s gives the real system above and carries over to mixed states, open systems and imaginary time. They then showed that the raw system can fail because a global phase is invisible physically but not in the derivatives, and added corrections: Mᵢⱼ = Aᵢⱼ + (∂ᵢ⟨φ|)|φ⟩ (∂ⱼ⟨φ|)|φ⟩ and Vᵢ = Cᵢ + i(∂ᵢ⟨φ|)|φ⟩⟨H⟩. This page checked numerically that these equal the Gram matrix and drive vector of the derivatives with their component along |φ⟩ removed, to machine precision, which is how the code below builds them.",
      ],
    },
    {
      heading: "The three-spin quench used on this page: exact reference values",
      body: [
        "All numbers in this and the next five sections are this page’s own simulations, run on 26 December 2026 with Python 3.13, NumPy 2.5.3 and SciPy 1.18.1. The model is H = −(Z₁Z₂ + Z₂Z₃) − (X₁ + X₂ + X₃), started in |000⟩, which is the ground state of the chain without its field; switching the field on at h = J = 1 is a quench to the chain’s critical point. The site’s quantum simulation lesson uses a two-spin chain at h = 0.7 and the imaginary-time page a four-qubit chain with a longitudinal field, so the numbers here do not overlap with theirs.",
        "The spectrum is symmetric: ±3.493959, ±2.603875, ±1 and ±0.109916. The chain is unchanged by swapping spins 1 and 3, and so is |000⟩, so the state never leaves the six-dimensional reflection-even sector; correspondingly |000⟩ has zero weight on the two levels at ±1, and its weights on the others are 0.2835 (E = −3.494), 0.4409 (−2.604), 0.2111 (−0.110), 0.0173 (0.110), 0.0053 (2.604) and 0.0418 (3.494). The energy stays at ⟨H⟩ = −2 throughout.",
      ],
      table: {
        caption: "Exact evolution of |000⟩ under the three-spin chain (this page’s calculation, 26 December 2026). The return probability is |⟨000|ψ(t)⟩|²; Z̄ is the average of Z₁, Z₂, Z₃.",
        headers: ["t", "Return probability", "⟨Z̄⟩"],
        rows: [
          ["0", "1", "1"],
          ["0.5", "0.530802", "0.603289"],
          ["1", "0.238928", "0.070236"],
          ["1.5", "0.233310", "−0.050948"],
          ["2", "0.500324", "0.041458"],
          ["2.5", "0.255563", "−0.062056"],
          ["3", "0.088254", "−0.386073"],
        ],
      },
    },
    {
      heading: "Fidelity against time for Trotter and McLachlan circuits of the same depth",
      body: [
        "Both methods use the same building block: a layer of X rotations and a layer of ZZ rotations. A first-order Trotter circuit with r steps fixes every angle at t/r; the variational circuit with L layers lets each of its angles move. Each ZZ rotation costs 2 CNOTs, and in both circuits the first ZZ layer acts on |000⟩ only as a phase and can be dropped, so r Trotter steps cost 4(r − 1) CNOTs and L variational layers cost 4(L − 1), with 5L − 2 angles. The McLachlan runs use fourth-order Runge–Kutta with δt = 0.01, angles starting at zero, and a least-squares solve with relative cut-off 10⁻⁶.",
      ],
      table: {
        caption: "Fidelity |⟨ψ_exact(t)|ψ(t)⟩|² for the three-spin quench (this page’s simulation, 26 December 2026). CNOT counts exclude the dropped first ZZ layer.",
        headers: ["Circuit", "CNOTs", "t = 0.5", "t = 1", "t = 1.5", "t = 2", "t = 2.5", "t = 3"],
        rows: [
          ["Trotter, r = 1", "0", "0.807393", "0.403898", "0.403879", "0.336318", "0.196595", "0.068144"],
          ["Trotter, r = 3", "8", "0.984613", "0.955096", "0.834359", "0.801732", "0.366738", "0.330378"],
          ["Trotter, r = 6", "20", "0.996387", "0.989676", "0.970000", "0.988059", "0.820189", "0.775440"],
          ["Trotter, r = 21", "80", "0.999717", "0.999183", "0.997871", "0.999535", "0.990957", "0.991164"],
          ["McLachlan, L = 1 (3 angles)", "0", "0.807393", "0.403898", "0.403879", "0.336318", "0.196595", "0.068144"],
          ["McLachlan, L = 2 (8 angles)", "4", "0.999451", "0.933157", "0.552664", "0.372013", "0.325109", "0.158272"],
          ["McLachlan, L = 3 (13 angles)", "8", "1.000000", "1.000000", "1.000000", "1.000000", "1.000000", "1.000000"],
        ],
      },
      after: [
        "The one-layer row equals the one-step Trotter row to every printed digit. That is not luck: with only X rotations the state is a product state, and for a product state reached from |000⟩ by X rotations the ZZ terms contribute nothing to C, so McLachlan’s equations give each X angle the rate h, which is exactly what one Trotter step does.",
        "The three-layer circuit tracks the exact state to infidelity about 4 × 10⁻⁸, and a longer run kept that out to t = 8 (2.3 × 10⁻⁶ at t = 10). Its 13 angles exceed the 10 real parameters needed to describe any state of the six-dimensional sector up to phase, so here the exact curve lies on the variational surface. First-order Trotter needs 21 steps (80 CNOTs) to stay above 0.99 on a 0.05 grid up to t = 3, and second-order Trotter needs 11 steps (44 CNOTs). The two-layer circuit, by contrast, is good to t ≈ 0.75 (0.990) and then fails in a way that no smaller time step repairs.",
      ],
    },
    {
      heading: "The A matrix along the run, the regulariser and the phase correction",
      body: [
        "For Pauli rotations e^(−iθP) every diagonal entry of A is 1 before the phase correction, so only off-diagonal entries need circuits. At t = 0, with all angles zero, the corrected 13 × 13 matrix has rank 3: only the first three X rotations move |000⟩ in independent directions. Along the rest of the run its rank is 11, so two directions in angle space never change the state at first order and the system is always singular. A pseudo-inverse picks the smallest-norm θ̇; a Tikhonov regulariser solves (A + λI)θ̇ = C instead and biases every step towards smaller velocities.",
        "That bias is visible without any noise. With an Euler step of 0.01, the three-layer circuit reaches fidelity 0.99933 at t = 3 with the pseudo-inverse, 0.99900 with λ = 0.001, 0.99388 with λ = 0.01, 0.97149 with λ = 0.03 and 0.81633 with λ = 0.1. The phase correction matters only when the ansatz cannot absorb the phase itself. For the two-layer circuit, leaving it out lowered the fidelity from 0.999451 to 0.989043 at t = 0.5 and from 0.933157 to 0.682793 at t = 1; for the three-layer circuit the results were the same with or without it, and in the uncut circuit the idle first-layer ZZ angles act as a phase parameter and hide the difference.",
      ],
      table: {
        caption: "Average magnetisation ⟨Z̄⟩ from three circuits against the exact value (this page’s simulation, 26 December 2026).",
        headers: ["t", "Exact", "McLachlan L = 2", "Trotter r = 3", "McLachlan L = 3"],
        rows: [
          ["1", "0.0702", "0.0482", "0.0484", "0.0701"],
          ["2", "0.0415", "−0.6311", "0.1068", "0.0411"],
          ["3", "−0.3861", "−0.4577", "−0.5812", "−0.3860"],
        ],
      },
      after: [
        "The two-layer value at t = 2 has the wrong sign and a magnitude 15 times too large. A reader shown only that curve would not see the failure, but the run itself carries a warning. The minimised McLachlan distance equals the energy variance minus θ̇ᵀAθ̇, both measurable: for the two-layer circuit it is 0.031 at t = 0.5, 1.02 at t = 1 and 1.48 at t = 1.5, while for the three-layer circuit it stays below 10⁻¹⁴. The energy variance of the exact state is conserved at 3, yet the two-layer state’s variance drifts to 4.00 at t = 1 and 4.56 at t = 1.5, a second check that needs no exact solution.",
      ],
    },
    {
      heading: "Shot noise: how many repetitions each circuit needs",
      body: [
        "On hardware every entry of A and C is an average of ±1 outcomes. To mimic that, this page added independent Gaussian noise of standard deviation 1/√N_s to each off-diagonal A entry and √5/√N_s to each C entry (the square root of the sum of squared coefficients of the five Pauli terms), at every Euler step of 0.01, for the 13-angle circuit, and averaged five random seeds. This is a simplified noise model: real estimates have state-dependent variance below these bounds, and hardware adds gate noise on top.",
      ],
      table: {
        caption: "Fidelity at t = 3 under simulated shot noise, mean (worst) of five seeds, Euler δt = 0.01, 13 angles (this page’s simulation, 26 December 2026). The noiseless values are 0.99388, 0.97149 and 0.81633 for the three λ.",
        headers: ["Shots per circuit N_s", "λ = 0.01", "λ = 0.03", "λ = 0.1"],
        rows: [
          ["10⁴", "0.0804 (0.0210)", "0.0535 (0.0119)", "0.8223 (0.8199)"],
          ["10⁵", "0.5332 (0.0345)", "0.9718 (0.9709)", "0.8163 (0.8152)"],
          ["10⁶", "0.9938 (0.9936)", "0.9714 (0.9710)", "0.8161 (0.8157)"],
        ],
      },
      after: [
        "Each column has a threshold: below it, noise in the small-eigenvalue directions of A sends the angles off course and the fidelity collapses; above it, the result settles at the noiseless value for that λ. A larger λ lowers the threshold but also lowers the ceiling. Reaching 0.99 here needed 10⁶ shots per circuit. With 158 circuits per evaluation and 300 steps, that is 4.74 × 10¹⁰ shots for a three-qubit, three-time-unit simulation that a laptop does exactly in milliseconds.",
      ],
    },
    {
      heading: "pVQD on the same chain: linear cost per step, inherited Trotter error",
      body: [
        "Barison, Vicentini and Carleo’s pVQD (full text read for this page) minimises the step infidelity 1 − |⟨0|C†(w)e^(iHδt)C(w + dw)|0⟩|², with e^(−iHδt) replaced by a Trotter step, over the change dw, using parameter-shift gradients and the previous step’s dw as the starting guess. They report its sample cost as O(p) per step for p parameters, against quadratic for methods that build A, and give an upper bound of 2M n_t n_s p samples. Their tests were noiseless and shot-noise simulations of a transverse-field Ising chain with J = 1/4 and h = 1; the paper reports no hardware run.",
        "This page ran pVQD with the same 13-angle circuit, δt = 0.05 (60 steps to t = 3), a BFGS optimiser with exact parameter-shift gradients (2 × 13 circuits each) and two stopping tolerances, targeting either one first-order Trotter step or the exact step.",
      ],
      table: {
        caption: "pVQD on the three-spin quench, δt = 0.05, 13 angles (this page’s simulation, 26 December 2026). Circuits per step count cost evaluations plus 26 per gradient.",
        headers: ["Target, gradient tolerance", "F(t = 1)", "F(t = 2)", "F(t = 3)", "Circuits per step", "Circuits to t = 3"],
        rows: [
          ["Trotter step, 10⁻⁴", "0.998882", "0.999827", "0.998817", "261.4", "15,687"],
          ["Exact step, 10⁻⁴", "0.999941", "0.999937", "0.999936", "265.9", "15,957"],
          ["Trotter step, 10⁻⁶", "0.999086", "0.999881", "0.999004", "478.8", "28,728"],
          ["Exact step, 10⁻⁶", "1.000000", "1.000000", "1.000000", "506.2", "30,375"],
        ],
      },
      after: [
        "With a Trotter target, pVQD’s fidelity is almost exactly that of plain first-order Trotter with the same step: 60-step Trotter gives 0.999099, 0.999881 and 0.999016 at t = 1, 2, 3. The method does not remove Trotter error; it compresses a 60-step, 236-CNOT circuit into the 8-CNOT ansatz, at the cost of overlap circuits of about 20 CNOTs (ansatz, one step, inverse ansatz) run many times. In this example the optimiser took about 10 iterations per step at tolerance 10⁻⁴, more than the single iteration Barison et al. often saw, because a quench from |000⟩ changes the state quickly.",
      ],
    },
    {
      heading: "Counting circuits for one simulation, and a 24-line implementation",
      body: [
        "The table puts the three approaches on the same footing for the three-spin quench to t = 3. “Circuit evaluations” counts distinct circuits to be estimated, each needing its own batch of shots; it is the number to multiply by N_s.",
      ],
      table: {
        caption: "Resource count for reaching t = 3 on the three-spin quench at fidelity about 0.99 or better (this page’s counts, 26 December 2026).",
        headers: ["Method", "CNOTs in the deepest circuit", "Circuit evaluations", "What limits accuracy"],
        rows: [
          ["First-order Trotter, r = 21", "80", "1 per time point", "Trotter error, gate noise"],
          ["Second-order Trotter, r = 11", "44", "1 per time point", "Trotter error, gate noise"],
          ["McLachlan, Euler, 300 steps", "8 (plus control for Hadamard tests)", "47,400", "Ansatz, regulariser, shot noise"],
          ["McLachlan, RK4, 300 steps", "8 (plus control)", "189,600", "Ansatz, regulariser, shot noise"],
          ["pVQD, 60 steps, tolerance 10⁻⁴", "about 20 (overlap circuit)", "15,687", "Ansatz, Trotter step, optimiser"],
        ],
      },
      code: {
        caption: "McLachlan real-time simulation of the three-spin quench with the 13-angle circuit and the phase-corrected A and C. Run on 26 December 2026 with Python 3.13, NumPy 2.5.3 and SciPy 1.18.1; the three output lines are shown after the code.",
        lines: [
          "import numpy as np; from scipy.linalg import expm",
          "X=np.array([[0,1],[1,0]]); Z=np.diag([1,-1]); I=np.eye(2)",
          "k3=lambda a,b,c: np.kron(np.kron(a,b),c)",
          "ZZ=[k3(Z,Z,I),k3(I,Z,Z)]; XS=[k3(X,I,I),k3(I,X,I),k3(I,I,X)]",
          "H=-sum(ZZ)-sum(XS); psi0=np.eye(8)[0].astype(complex)",
          "G=XS+ZZ+XS+ZZ+XS                     # 3 layers, 13 angles",
          "def U(t,P): return np.cos(t)*np.eye(8)-1j*np.sin(t)*P",
          "def AC(th):",
          "    fw=[psi0]",
          "    for t,P in zip(th,G): fw.append(U(t,P)@fw[-1])",
          "    psi=fw[-1]; D=[]",
          "    for k,P in enumerate(G):",
          "        v=-1j*P@fw[k+1]",
          "        for t,Q in zip(th[k+1:],G[k+1:]): v=U(t,Q)@v",
          "        D.append(v - np.vdot(psi,v)*psi)  # remove global-phase part",
          "    D=np.array(D); return np.real(D.conj()@D.T), np.imag(D.conj()@H@psi), psi",
          "f=lambda th: np.linalg.lstsq(*AC(th)[:2],rcond=1e-6)[0]",
          "th=np.zeros(13); dt=0.01",
          "for s in range(1,301):",
          "    k1=f(th);k2=f(th+dt/2*k1);k3=f(th+dt/2*k2);k4=f(th+dt*k3)",
          "    th=th+dt/6*(k1+2*k2+2*k3+k4)",
          "    if s%100==0:",
          "        ex=expm(-1j*H*s*dt)@psi0",
          "        print(f't={s*dt:.0f}  1 - fidelity = {1-abs(np.vdot(ex,AC(th)[2]))**2:.1e}')",
        ],
      },
      after: [
        "Output: t=1, t=2 and t=3 each print 1 - fidelity = 4.3e-08. The small constant infidelity is picked up in the first steps, where A has rank 3 and the cut-off discards directions.",
      ],
    },
    {
      heading: "Why exact tracking stops being cheap: circuit size against chain length",
      body: [
        "The three-spin result looks like a free lunch, so the same experiment was repeated for four- and five-spin chains with the same Hamiltonian, start state and layer structure: for each n, the smallest L whose McLachlan run kept fidelity at least 0.99 at t = 0.5, 1, …, 3, against the smallest first-order Trotter step count that stayed above 0.99 on a 0.05 grid.",
      ],
      table: {
        caption: "Smallest variational depth and Trotter step count for fidelity ≥ 0.99 up to t = 3 (this page’s simulation, 26 December 2026). The last column is 2D − 2 for the reflection-even sector of dimension D.",
        headers: ["Spins n", "Variational L (angles, CNOTs)", "Trotter r (CNOTs)", "Sector dimension D", "Real parameters for any sector state"],
        rows: [
          ["3", "3 (13, 8)", "21 (80)", "6", "10"],
          ["4", "4 (25, 18)", "29 (168)", "10", "18"],
          ["5", "5 (41, 32)", "24 (184)", "20", "38"],
          ["10", "not run", "not run", "528", "1,054"],
          ["20", "not run", "not run", "524,800", "1,049,598"],
        ],
      },
      after: [
        "At n = 3, 4 and 5 the circuits that work are exactly those with at least as many angles as the sector has real dimensions; every smaller depth failed badly (for n = 5 the best fidelity minimum with L = 4 was 0.360). That is the signature of an ansatz that succeeds by covering the whole reachable space, which costs a number of angles growing like the sector dimension, roughly 2ⁿ. With L = n layers the angle count grows only as 2n² (181 at n = 10), far short of 1,054. Whether a polynomial-size circuit can follow a quench to a given time depends on how much entanglement the evolution builds, and after a quench it generally grows with time; that is why claims of long-time tracking at large n need checking against the expressivity of the circuit, not only its depth.",
      ],
    },
    {
      heading: "Hardware runs: devices, sizes and the authors’ reported values",
      body: [
        "The table lists the hardware experiments found for this page. Not all use McLachlan’s equations: several fit the state step by step by fidelity, which Barison et al. show reduces to the McLachlan update for small steps. Values are those reported by the authors.",
      ],
      table: {
        caption: "Hardware demonstrations of variational real-time simulation, as reported in the cited papers (opened 26 December 2026).",
        headers: ["Paper", "Device and qubits used", "Method and model", "Reported result"],
        rows: [
          ["Chen et al., 2019 preprint", "12-qubit superconducting processor, up to 4 qubits used", "M θ̇ = V with Hadamard-test circuits, δt = 0.01; time-dependent Ising chains of 2 and 3 spins", "Fidelities 99.5, 98.8, 99.6 and 99.3 % for the four two-spin eigenstates; 98.9 % final fidelity for three spins"],
          ["Cîrstoiu et al., 2020", "Rigetti Aspen-4, 1 + 1 qubits", "VFF on a random single-qubit unitary, Δt = 0.5", "Entanglement fidelity above 0.7 for 150 steps; iterated Trotter 0.586 by step 25; fast-forwarding factor at least 6"],
          ["Gibbs et al., 2021 preprint", "ibmq_toronto and ibmq_rome; Rigetti Aspen-8; 2 qubits", "Fixed-state VFF; XY chain from |10⟩, Δt = 0.5", "Fidelity above 0.9 to 625 steps and above 0.8 to 1,275; Trotter below 0.9 after 4 steps"],
          ["Berthusen et al., 2021 preprint", "IBM Santiago, 3 qubits", "Variational Trotter compression, 6 angles; Heisenberg chain from the Néel state, 10 compressions of τ = 2", "Mean step fidelity 0.969; about 0.8 near t = 16/J; 2¹³ shots per circuit; 2 to 3 hours per point"],
          ["Liu et al., 2025 preprint", "Origin Quantum Wukong (102-qubit chip), at most 10 qubits used", "Step-wise fidelity fitting with a penalty term; dissipative Ising chain of 6 sites (50 steps) and Hatano–Nelson chain of 10 sites (20 steps)", "Agreement described qualitatively; no fidelity figure against exact results given; training stopped at loss 10⁻²"],
        ],
      },
      after: [
        "Two caveats apply across the table. First, the fidelities are against the exact state of a system small enough to diagonalise, which is the only way to grade them. Second, several runs choose favourable settings: Chen et al. used a classically precomputed grid of parameter values, Berthusen et al. compared hardware against a noiseless Trotter simulation, and Liu et al. show the best of 50 repeated runs for each point. None of these is a flaw for a proof of principle, but none supports a claim about larger systems.",
      ],
    },
    {
      heading: "Open problems, and questions to ask of a variational dynamics claim",
      body: [
        "Miessen, Ollitrault and Tavernelli (2021) compared Trotter and McLachlan simulations of a spin–boson model and wrote that the variational method, despite a clear reduction of gate cost, is unlikely to lead to a quantum advantage for time-dependent problems in its present form, mainly because of the measurement overhead of order N_shots(N_θ² + N_h N_θ) circuits per step. Their formulas give 7 gradient circuits and 9 Hamiltonian terms for the smallest case (computed here from their expressions), so N_θ² + N_h N_θ = 49 + 63 = 112 circuit types per step before shots. Ferreira-Martins et al. (arXiv 2612.08381, December 2026) attack the A-matrix cost by using a fully expressive state-preparation circuit whose metric is known analytically, so only C is estimated; on 16 simulated qubits they report 38,609 state energies per step against about 3.3 × 10⁸ entries for a dense A and C. A fully expressive circuit has exponentially many angles, so this trades one exponential cost for another; the authors state that they make no advantage claim.",
      ],
      bullets: [
        "Is the system small enough to check exactly? If so, the result is a demonstration of control, not of capability.",
        "How many angles does the ansatz have compared with the dimension of the reachable sector? Exact tracking with a complete ansatz says little about larger systems.",
        "What is compared with what? A variational circuit on hardware against a Trotter circuit on the same hardware, with the same mitigation, is the fair test.",
        "How many circuits and shots were used in total, and how was the regulariser or pseudo-inverse cut-off chosen?",
        "Were runs selected, parameters precomputed classically, or observables post-selected on symmetries?",
      ],
    },
  ],
  refs: [
    { title: "Efficient variational quantum simulator incorporating active error minimisation", url: "https://arxiv.org/abs/1611.09301", publisher: "arXiv (Ying Li, Simon C. Benjamin); Physical Review X 7, 021050 (2017)", note: "Opened 26 December 2026. Abstract page: submission 28 November 2016, version 5 of 19 June 2017, DOI 10.1103/PhysRevX.7.021050. Also read the full text at arxiv.org/pdf/1611.09301: the Lagrangian derivation and the note on McLachlan’s principle, the ancilla circuit for each coefficient, the circuit count N_v²N_d² + N_vN_dN_H, the error-extrapolation scheme with scale factors and twirling, and the three-spin Ising test with 0.1 % two-qubit error and about ten times lower distance than Trotter." },
    { title: "Theory of variational quantum simulation", url: "https://arxiv.org/pdf/1812.08767v4.pdf", publisher: "arXiv (Xiao Yuan, Suguru Endo, Qi Zhao, Ying Li, Simon Benjamin); Quantum 3, 191 (2019)", note: "Opened 26 December 2026. Read the full text (version 4) and the abstract page (submitted 20 December 2018, journal reference Quantum 3, 191): the comparison of Dirac–Frenkel, McLachlan and time-dependent principles, the conclusion that McLachlan’s is consistent for real parameters and mixed states, the global-phase corrections to M and V, and the single-qubit and two-qubit open-system examples." },
    { title: "An efficient quantum algorithm for the time evolution of parameterized circuits", url: "https://arxiv.org/pdf/2101.04579v2", publisher: "arXiv (Stefano Barison, Filippo Vicentini, Giuseppe Carleo); Quantum 5, 512 (2021)", note: "Opened 26 December 2026. Read the full text and the abstract page (submitted 12 January 2021, DOI 10.22331/q-2021-07-28-512): the step-infidelity cost, parameter-shift gradients, O(p) cost per step against quadratic for methods building the metric, the 2M n_t n_s p sample bound, the J = 1/4, h = 1 Ising tests, and that no hardware run is reported." },
    { title: "Variational fast forwarding for quantum simulation beyond the coherence time", url: "https://www.nature.com/articles/s41534-020-00302-0", publisher: "npj Quantum Information 6, 82 (2020) (Cîrstoiu, Holmes, Iosue, Cincio, Coles, Sornborger)", note: "Opened 26 December 2026. Checked the W D W† construction, the local Hilbert–Schmidt test cost, the Rigetti Aspen-4 run on 1 + 1 qubits at Δt = 0.5 (entanglement fidelity above 0.7 to 150 steps, Trotter 0.586 by 25, factor at least 6), and the stated limits from the no-fast-forwarding theorem." },
    { title: "Long-time simulations with high fidelity on quantum hardware", url: "https://ar5iv.arxiv.org/html/2102.04313", publisher: "arXiv 2102.04313 via ar5iv (Gibbs, Gili, Holmes, Commeau, Arrasmith, Cincio, Coles, Sornborger)", note: "Opened 26 December 2026. Read the full text: fixed-state VFF needing n rather than 2n qubits, the two-qubit XY runs on ibmq_toronto, ibmq_rome and Rigetti Aspen-8, fidelity above 0.9 to 625 steps and above 0.8 to 1,275, Trotter below 0.9 after 4 steps, and the simulated four-qubit and Fermi–Hubbard results." },
    { title: "Demonstration of Adiabatic Variational Quantum Computing with a Superconducting Quantum Coprocessor", url: "https://ar5iv.arxiv.org/html/1905.03150", publisher: "arXiv 1905.03150 via ar5iv (Ming-Cheng Chen, Ming Gong, Xiao-Si Xu, Xiao Yuan and others)", note: "Opened 26 December 2026. Read the full text dated 8 May 2019: the dθ/dt = M⁻¹V update with Hadamard-test circuits, the 12-qubit processor with up to 4 qubits used, the two- and three-spin Ising chains, the precomputed parameter grid and δt = 0.01, and the reported fidelities (99.5, 98.8, 99.6, 99.3 % and 98.9 %)." },
    { title: "Quantum dynamics simulations beyond the coherence time on NISQ hardware by variational Trotter compression", url: "https://arxiv.org/pdf/2112.12654", publisher: "arXiv (Noah F. Berthusen, Thaís V. Trevisan, Thomas Iadecola, Peter P. Orth)", note: "Opened 26 December 2026. Read the full text dated 24 December 2021: the overlap cost with one Trotter step, the IBM Santiago run on 3 qubits with 6 angles and 10 compressions of τ = 2, mean fidelity 0.969, about 0.8 near t = 16/J against a noiseless six-step Trotter circuit, the mitigation stack and 2¹³ shots per circuit." },
    { title: "Quantum algorithms for quantum dynamics: A performance study on the spin-boson model", url: "https://ar5iv.labs.arxiv.org/html/2108.04258", publisher: "arXiv 2108.04258 via ar5iv (Alexander Miessen, Pauline J. Ollitrault, Ivano Tavernelli)", note: "Opened 26 December 2026. Read the full text: the Trotter versus McLachlan comparison on the spin–boson model, the gradient-circuit and Hamiltonian-term counts, the per-step circuit scaling N_shots(N_θ² + N_h N_θ), the ibmq_santiago noise-model study, and the conclusion that the method is unlikely to give a quantum advantage in its current form." },
    { title: "Variational quantum simulation of many-body dissipative dynamics on a superconducting quantum processor", url: "https://arxiv.org/pdf/2510.20118", publisher: "arXiv (Huan-Yu Liu, Tai-Ping Sun, Zhao-Yun Chen and others)", note: "Opened 26 December 2026. Read the full text dated 24 October 2025: the fidelity-plus-penalty loss, the Wukong device table (102 qubits, at most 10 used), the six-site Ising and ten-site Hatano–Nelson runs with their step counts, the 50 repeated runs per point, and the absence of a quantitative fidelity figure against exact results." },
    { title: "Long-time variational quantum simulation", url: "https://arxiv.org/pdf/2612.08381", publisher: "arXiv (André J. Ferreira-Martins, Thiago O. Maciel, Renato M. S. Farias, Giancarlo Camilo, Allan Tosta, Tobias Haug, Leandro Aolita)", note: "Opened 26 December 2026. Read the full text: the fully expressive ansatz with an analytically known metric, the estimate of only the driving vector, the Bose–Hubbard and 16-qubit Fermi–Hubbard simulations, the 38,609 versus about 3.3 × 10⁸ count, and the statement that no hardware run and no advantage claim is made." },
  ],
};
