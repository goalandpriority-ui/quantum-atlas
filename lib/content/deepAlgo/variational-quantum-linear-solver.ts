import type { DeepProfile } from "../deepTypes";

export const variationalQuantumLinearSolver: DeepProfile = {
  checkedOn: "December 24, 2026",
  sections: [
    {
      heading: "The two VQLS costs and the κ² certificate as Bravo-Prieto and co-workers state them",
      body: [
        "Write |x⟩ = V(α)|0⟩ for the trial state and |ψ⟩ = A|x⟩ for its image. The full text of arXiv:1909.05820 defines four costs. The unnormalised global cost is Ĉ_G = ⟨x|H_G|x⟩ with H_G = A†(1 − |b⟩⟨b|)A, which equals ⟨ψ|ψ⟩ − |⟨b|ψ⟩|². Dividing by ⟨ψ|ψ⟩ gives the normalised global cost C_G = 1 − |⟨b|Ψ⟩|², where |Ψ⟩ is |ψ⟩ rescaled to unit length. The local costs replace the single projector |0…0⟩⟨0…0| hidden inside |b⟩⟨b| = U|0…0⟩⟨0…0|U† by the average (1/n) Σ_j |0_j⟩⟨0_j| ⊗ 1, so H_L = A†U(1 − (1/n) Σ_j |0_j⟩⟨0_j| ⊗ 1)U†A, and C_L = Ĉ_L/⟨ψ|ψ⟩.",
        "The paper’s Eq. 9 then states four inequalities: Ĉ_G ≥ ε²/κ², C_G ≥ ε²/κ², Ĉ_L ≥ ε²/(nκ²) and C_L ≥ ε²/(nκ²). Here ε is the trace distance between the trial state and the exact normalised solution, and κ is the condition number of A. For the unnormalised versions the paper assumes A has been scaled so that its largest singular value is at most 1; the normalised versions do not care about scaling. Eq. 10 gives a tighter form with an extra factor 1/⟨ψ|ψ⟩.",
        "For two pure states the trace distance is √(1 − F), where F is the fidelity |⟨x|x*⟩|². So ε² = 1 − F and the bounds read: infidelity ≤ κ² C_G and infidelity ≤ nκ² C_L. That is how they are used on this page. They are one-sided. A small cost forces a good solution, but a good solution can still have a cost far above the bound, and the bound says nothing about how many optimisation steps are needed to get there.",
        "Why κ² appears, in one line of reasoning: if the trial vector differs from the exact solution by a small angle, its image under A differs from |b⟩ by an angle that can be as small as roughly 1/κ times as large, because A can shrink some directions by its smallest singular value while keeping others at its largest. Costs are squared overlaps, so the factor becomes κ². For the local cost the extra n comes from averaging n single-qubit projectors: an error can show up on only one of the n qubits, and the average then dilutes it by 1/n.",
      ],
    },
    {
      heading: "A fresh 8 × 8 example: five Pauli strings, κ = 5.005, right-hand side |+⟩|0⟩|+⟩",
      body: [
        "The lessons and the other linear-solver pages on this site already use a 4 × 4 indefinite matrix with κ = 4 (HHL), a 4 × 2 pseudoinverse (QSVT) and a 3-site Ising chain (LCU). PennyLane’s published VQLS demo uses A = I + 0.2 X₀Z₁ + 0.2 X₀ with |b⟩ = H⊗H⊗H|000⟩, and the original paper’s examples use Ising-type matrices with a uniform |b⟩. This page uses a different system, chosen as an illustration: A = 1.0·III + 0.4·X₀X₁ + 0.25·Z₁Z₂ + 0.2·X₂ + 0.1·Z₀, with qubit 0 written first, and |b⟩ = |+⟩|0⟩|+⟩.",
        "Because every term is a real symmetric Pauli string, A is real symmetric. Its diagonal runs 1.35, 0.85, 0.85, 1.35, 1.15, 0.65, 0.65, 1.15; the X₀X₁ term puts 0.4 between basis states that differ in the first two bits, and the X₂ term puts 0.2 between states that differ in the last bit. Exact diagonalisation gives four distinct eigenvalues, 0.3330, 0.6835, 1.3165 and 1.6670, each with multiplicity 2. They are all positive, so A is positive definite, and κ = 1.6670/0.3330 = 5.005.",
        "The right-hand side (|000⟩ + |001⟩ + |100⟩ + |101⟩)/2 is prepared by U = H ⊗ I ⊗ H, two Hadamard gates. Solving directly gives ‖A⁻¹b‖ = 1.1552 and the normalised solution in the table below. A user who wanted only the probability that the solution sits on states with qubit 2 equal to 1 would estimate 0.2681 + 0.0373 + 0.4854 + 0.0251 ≈ 0.8160 (0.8160 before rounding) from a trained circuit; that kind of statistic is what VQLS is for.",
      ],
      table: {
        caption: "Exact normalised solution |x⟩ ∝ A⁻¹|b⟩ for the example (computed on 24 December 2026 with NumPy 2.5.3; an illustration chosen for this page).",
        headers: ["Basis state", "Amplitude of |x⟩", "Probability", "Amplitude of |b⟩"],
        rows: [
          ["|000⟩", "0.2806", "0.0787", "0.5"],
          ["|001⟩", "0.5178", "0.2681", "0.5"],
          ["|010⟩", "−0.0892", "0.0080", "0"],
          ["|011⟩", "−0.1932", "0.0373", "0"],
          ["|100⟩", "0.2862", "0.0819", "0.5"],
          ["|101⟩", "0.6967", "0.4854", "0.5"],
          ["|110⟩", "−0.1239", "0.0154", "0"],
          ["|111⟩", "−0.1586", "0.0251", "0"],
        ],
      },
      after: [
        "The solution is not close to |b⟩. Their overlap is ⟨b|x⟩ = (0.2806 + 0.5178 + 0.2862 + 0.6967)/2 = 0.8907, so |⟨b|x⟩|² = 0.7933 and the trivial guess |x⟩ = |b⟩ has infidelity 0.207. The weight also moves within the support of |b⟩: |b⟩ spreads it equally over four states, while |x⟩ puts 0.4854 on |101⟩ and only 0.0787 on |000⟩. The optimiser has real work to do.",
      ],
    },
    {
      heading: "Training the nine-angle ansatz: the cost-versus-fidelity trace",
      body: [
        "The ansatz V(α) is an RY rotation on each of the three qubits, then CNOT from qubit 0 to 1 and CNOT from 1 to 2, repeated D times, closed by a final RY layer. It only produces real amplitudes, which is enough here because A and |b⟩ are real. Each cost was minimised with SciPy’s BFGS from 10 starting points drawn uniformly from [0, 2π) with seeds 0 to 9, in an exact state-vector simulation. Results, best of 10 starts: with D = 1 (6 angles) the global cost stops at 1.124 × 10⁻³ (fidelity 0.99469) and the local cost at 7.587 × 10⁻⁴ (fidelity 0.99500); with D = 2 (9 angles) both costs reach about 10⁻¹⁵ and fidelity 1.0000000000, and all 10 starts end below 10⁻⁸; with D = 3 (12 angles) the same happens in fewer iterations.",
        "The table follows the D = 2 global-cost run from seed 0, which took 75 BFGS iterations. At each recorded iteration it lists both costs, the true infidelity 1 − F and the two upper bounds the certificate gives. The bound columns are always above the true infidelity, as the theorem requires. Two other features are worth seeing. The run sat on a shelf between iterations 18 and 45, with C_G between 1.4 and 1.9 × 10⁻³, before finding the way down, so a stopping rule based on lack of progress would have quit early at 99.5% fidelity. And early on the bound is useless: at iteration 0 it allows infidelity 17, which is no information at all, and among the recorded points it is first below 1 at iteration 9.",
      ],
      table: {
        caption: "D = 2 ansatz, global cost minimised by BFGS from seed 0; n = 3, κ² = 25.05, nκ² = 75.16. Exact simulation run on 24 December 2026 with Python 3.13, NumPy 2.5.3 and SciPy 1.18.1.",
        headers: ["BFGS iteration", "C_G", "C_L", "True infidelity 1 − F", "Global bound κ²C_G", "Local bound nκ²C_L"],
        rows: [
          ["0", "0.6860", "0.3033", "0.9524", "17.19", "22.80"],
          ["9", "5.94 × 10⁻³", "4.04 × 10⁻³", "2.76 × 10⁻²", "0.149", "0.304"],
          ["18", "1.92 × 10⁻³", "1.37 × 10⁻³", "6.13 × 10⁻³", "4.82 × 10⁻²", "0.103"],
          ["36", "1.68 × 10⁻³", "1.07 × 10⁻³", "5.43 × 10⁻³", "4.20 × 10⁻²", "8.01 × 10⁻²"],
          ["54", "2.37 × 10⁻⁴", "1.41 × 10⁻⁴", "4.76 × 10⁻⁴", "5.93 × 10⁻³", "1.06 × 10⁻²"],
          ["63", "8.39 × 10⁻⁷", "6.15 × 10⁻⁷", "1.12 × 10⁻⁶", "2.10 × 10⁻⁵", "4.62 × 10⁻⁵"],
          ["75", "1.5 × 10⁻¹⁴", "1.2 × 10⁻¹⁴", "8.0 × 10⁻¹⁴", "3.7 × 10⁻¹³", "9.0 × 10⁻¹³"],
        ],
      },
      after: [
        "How loose is the certificate? Over 20,000 random states (half real, half complex) the largest ratio of true infidelity to κ²C_G was 0.139, and to nκ²C_L was 0.097. For states at a fixed infidelity of 0.01 from the solution, C_G ranged from 2.29 × 10⁻³ to 3.49 × 10⁻², against the bound’s floor of 3.99 × 10⁻⁴, and C_L from 1.18 × 10⁻³ to 2.05 × 10⁻², against 1.33 × 10⁻⁴. For this matrix, then, the guarantee is safe but pessimistic by a factor of about 7 for the global cost and 10 for the local cost. That is a property of this example; a matrix whose eigenvalues are spread differently would give different ratios.",
      ],
      code: {
        caption: "Minimal reproduction of the local-cost run (23 lines). Run on 24 December 2026 with Python 3.13, NumPy 2.5.3 and SciPy 1.18.1. Output: kappa 5.0053 / start C_L 0.3033 C_G 0.6860 fidelity 0.0476 / final C_L 3.0e-15 C_G 7.2e-15 fidelity 1.0000000000 iterations 81.",
        lines: [
          "import numpy as np",
          "from scipy.optimize import minimize",
          "I=np.eye(2); X=np.array([[0.,1],[1,0]]); Z=np.diag([1.,-1]); H=np.array([[1.,1],[1,-1]])/np.sqrt(2)",
          "P={'I':I,'X':X,'Z':Z}; k=lambda *m: m[0] if len(m)==1 else np.kron(m[0],k(*m[1:]))",
          "c=[1.0,0.4,0.25,0.2,0.1]; s=['III','XXI','IZZ','IIX','ZII']",
          "A=sum(ci*k(*[P[ch] for ch in si]) for ci,si in zip(c,s))",
          "U=k(H,I,H); b=U[:,0]; ev=np.linalg.eigvalsh(A); print('kappa', round(ev[-1]/ev[0],4))",
          "CX=np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0.]]); W=k(I,CX)@k(CX,I)",
          "ry=lambda t: np.array([[np.cos(t/2),-np.sin(t/2)],[np.sin(t/2),np.cos(t/2)]])",
          "def V(t, D=2):",
          "    t=t.reshape(D+1,3); p=np.eye(8)[0]",
          "    for l in range(D+1):",
          "        p=k(*[ry(a) for a in t[l]])@p",
          "        if l<D: p=W@p",
          "    return p",
          "Q=sum(U@k(*[(I+Z)/2 if q==j else I for q in range(3)])@U.T for j in range(3))/3",
          "def C_L(t): psi=A@V(t); return 1-psi@Q@psi/(psi@psi)",
          "def C_G(t): psi=A@V(t); return 1-(b@psi)**2/(psi@psi)",
          "x=np.linalg.solve(A,b); x/=np.linalg.norm(x)",
          "t0=np.random.default_rng(0).uniform(0,2*np.pi,9)",
          "r=minimize(C_L,t0,method='BFGS',options={'gtol':1e-12})",
          "print('start C_L %.4f  C_G %.4f  fidelity %.4f'%(C_L(t0),C_G(t0),(x@V(t0))**2))",
          "print('final C_L %.1e  C_G %.1e  fidelity %.10f  iterations %d'%(r.fun,C_G(r.x),(x@V(r.x))**2,r.nit))",
        ],
      },
    },
    {
      heading: "How many Hadamard-test circuits one cost evaluation needs",
      body: [
        "A simulation evaluates the cost in one line; a quantum computer cannot. It has to assemble the cost from overlaps, each estimated by a Hadamard test: an ancilla in |+⟩ controls a unitary W acting on the prepared state, the ancilla is rotated back with a Hadamard gate and measured, and the probability of outcome 0 equals (1 + Re⟨x|W|x⟩)/2. A version with an extra phase gate on the ancilla gives the imaginary part. In the simulation for this page the test for W = A₂†A₁ = (Z₁Z₂)(X₀X₁) at the trained state gave P(0) = 0.5000, matching (1 + Re β₁₂)/2 with β₁₂ ≈ 0, so the overlap is zero there to machine precision.",
        "The norm ⟨ψ|ψ⟩ = Σ_l Σ_l′ c_l c_l′ β_ll′ with β_ll′ = ⟨x|A_l′†A_l|x⟩. The diagonal terms are 1 because each A_l is unitary. For real coefficients the off-diagonal terms enter in pairs as 2 Re β_ll′, so the paper’s count of L(L − 1)/2 distinct β terms is also the number of circuits. For the global numerator |⟨b|ψ⟩|² = |Σ_l c_l ⟨0|U†A_lV|0⟩|², one can estimate each of the L overlaps ⟨0|U†A_lV|0⟩ with a real and an imaginary Hadamard test (2L circuits), which needs controlled V and controlled U; the paper’s alternative, the Hadamard-overlap test, avoids the controls but uses 2n + 1 qubits. For the local numerator each qubit j contributes Σ c_l c_l′ ⟨x|A_l′†U Z_j U†A_l|x⟩, and here the diagonal terms l = l′ are not trivial, so each j needs L(L + 1)/2 circuits.",
        "These counts assume real coefficients and Pauli-string terms, the setting of this page; complex coefficients double some of them. A naive implementation that estimates every ordered pair with both a real and an imaginary test needs 2L²(n + 1) circuits instead, 200 for this example. The table uses the symmetric counting and includes the Ising-type family of the original paper, whose matrix (Σ_j X_j + J Σ_j Z_jZ_j+1 + η·1)/ζ has L = 2n terms.",
      ],
      table: {
        caption: "Distinct Hadamard-test circuits per cost evaluation, counted on this page as described in the text (real coefficients, Pauli-string terms). Illustrative counts, computed 24 December 2026.",
        headers: ["Pauli terms L", "Qubits n", "Norm circuits L(L − 1)/2", "Global cost total", "Local cost total", "Naive count 2L²(n + 1)"],
        rows: [
          ["2", "3", "1", "5", "10", "32"],
          ["5 (this page)", "3", "10", "20", "55", "200"],
          ["10", "3", "45", "65", "210", "800"],
          ["20", "3", "190", "230", "820", "3,200"],
          ["50", "3", "1,225", "1,325", "5,050", "20,000"],
          ["20 (Ising, n = 10)", "10", "190", "230", "2,290", "8,800"],
          ["100 (Ising, n = 50)", "50", "4,950", "5,150", "257,450", "1,020,000"],
        ],
      },
      after: [
        "The local cost is more trainable but costs more circuits: for the 50-qubit Ising family its numerator needs 252,500 circuits against 200 for the global cost, about 1,260 times more. Grouping commuting terms or measuring several overlaps in one circuit can cut these numbers, and later papers propose such schemes, but the quadratic growth in L is the baseline any hardware plan starts from.",
      ],
    },
    {
      heading: "Shot noise: turning the certificate into a measurement budget",
      body: [
        "Each circuit returns one bit per shot, so its overlap estimate has a standard error of about √(1 − v²)/√S for true value v and S shots. To see what that means for the certificate, the 55 local-cost overlaps at the trained D = 2 state were resampled 400 times with binomial shot noise and recombined into C_L. The true value there is 2.7 × 10⁻¹⁵, so everything the estimate shows is noise. The spread then sets the smallest cost a hardware run could confirm, and multiplying by nκ² = 75.16 gives the best fidelity it could certify.",
      ],
      table: {
        caption: "Simulated shot noise on C_L at the exact optimum of the example (400 resamplings per row, seed 3). The certified bound is nκ² times one standard deviation; values above 1 certify nothing. Run on 24 December 2026 with NumPy 2.5.3.",
        headers: ["Shots per circuit S", "Shots per evaluation (55 circuits)", "Standard deviation of C_L", "Infidelity certified at that level"],
        rows: [
          ["1,000", "55,000", "2.28 × 10⁻²", "1.71 (nothing)"],
          ["10,000", "550,000", "7.35 × 10⁻³", "0.55"],
          ["100,000", "5,500,000", "2.22 × 10⁻³", "0.17"],
          ["about 2.9 × 10⁷", "about 1.6 × 10⁹", "1.33 × 10⁻⁴", "0.01"],
        ],
      },
      after: [
        "The last row is extrapolated from the 1/√S scaling, not simulated. The lesson is that the κ² certificate, though real, is expensive to cash in: even on three qubits with κ = 5, certifying 99% fidelity through the local bound takes around a billion shots per cost evaluation, before any gate noise. Reading off a particular observable of the solution, rather than certifying the whole state, can be much cheaper, and is how applications would use VQLS in practice.",
      ],
    },
    {
      heading: "When adding layers does not help: a CZ-chain ansatz that cannot reach the solution",
      body: [
        "A tempting change is to replace each CNOT ladder by CZ gates on the same pairs, since CZ is native on many devices. On this example that choice fails in an instructive way. With RY layers separated by CZ(0,1) and CZ(1,2), the best local cost over 10 starts was 7.587 × 10⁻⁴ with fidelity 0.994998 at D = 1, 2, 4 and 6: the same number every time, and the same value the CNOT-ladder circuit reaches with only one block. More parameters bought nothing.",
        "The reason is algebraic. The CZ pair C = CZ(0,1)·CZ(1,2) squares to the identity, so any circuit R_D C R_D−1 C … R_0 is a product of rotations generated by the three Y_j and by their conjugates C Y_j C, which are Y₀Z₁, Z₀Y₁Z₂ and Z₁Y₂. Computing the Lie algebra these six generators span by repeated commutators gives dimension 12, against 28 for the full set of real rotations of 8-dimensional real vectors. The CNOT-ladder circuit, whose ladder W has higher order, generates all 28 dimensions in the same computation. A circuit family whose algebra is smaller than the full one has a reachable set that no depth can enlarge, and the solution of this system lies outside it.",
        "Two practical points follow. First, a VQLS run that stalls at a small but non-zero cost is not necessarily stuck in a local minimum or a plateau; the ansatz may simply exclude the answer, and adding layers will not fix it. Second, the certificate still works in that situation: C_L = 7.59 × 10⁻⁴ gives the bound 1 − F ≤ 0.057, which is true (the actual value is 0.005), so a user would correctly conclude that the state is good to about 94% at least, but cannot be improved with that ansatz.",
      ],
    },
    {
      heading: "Gradients as the system grows: global against local cost on a VQLS matrix family",
      body: [
        "The Cerezo et al. abstract (2020) states the rule that VQLS relies on: for layered circuits built from local 2-design blocks, global costs show exponentially vanishing gradients even at shallow depth, while local costs keep gradients that shrink at worst polynomially when depth is O(log n). The expressivity lesson already shows this for a pure state-preparation cost. To see it in VQLS itself, this page extends the example matrix to n qubits as A_n = I + 0.4 X₀X₁ + 0.25 Z₁Z₂ + 0.2 X_n−1 + 0.1 Z₀ with |b⟩ = H₀H_n−1|0…0⟩, keeps the coefficients fixed, and samples gradients of both costs for a brickwork ansatz: RY on every qubit, then CZ on alternating neighbouring pairs, two entangling blocks, three RY layers in total.",
        "For each n, 400 random angle settings were drawn and the derivative with respect to the first angle was computed by the parameter-shift rule, (C(θ + π/2) − C(θ − π/2))/2, which is exact for RY rotations. The variance of that derivative over the samples measures how flat the landscape is: when it is tiny, a hardware estimate with limited shots cannot tell which way is downhill.",
      ],
      table: {
        caption: "Variance of ∂C/∂θ₁ over 400 random settings of a two-block brickwork RY + CZ ansatz, for the n-qubit extension of the example matrix. Exact simulation (seed 5), run on 24 December 2026 with Python 3.13 and NumPy 2.5.3.",
        headers: ["Qubits n", "Variance, global cost", "Variance, local cost", "Local ÷ global"],
        rows: [
          ["4", "8.75 × 10⁻³", "7.39 × 10⁻³", "0.8"],
          ["6", "1.22 × 10⁻³", "3.83 × 10⁻³", "3.2"],
          ["8", "2.01 × 10⁻⁴", "2.06 × 10⁻³", "10.3"],
          ["10", "3.50 × 10⁻⁵", "1.22 × 10⁻³", "35.0"],
          ["12", "1.01 × 10⁻⁶", "9.29 × 10⁻⁴", "915.5"],
        ],
      },
      after: [
        "From 4 to 12 qubits the global-cost variance falls by a factor of about 8,600 and the local-cost variance by about 8. With a standard error of 1/√S per estimate, resolving a gradient of size √(10⁻⁶) = 10⁻³ needs of order a million shots, while the local-cost gradient at n = 12, about 0.03 in size, needs of order a thousand. This is the practical meaning of the paper’s advice to train with the local cost. The 2020 result covers shallow circuits only; noise-induced plateaus are a separate effect.",
      ],
    },
    {
      heading: "Published VQLS runs: what each one did and did not show",
      body: [
        "The table lists the runs and large simulations that the sources opened for this page report, with the authors’ own numbers. It is a snapshot, not a census.",
      ],
      table: {
        caption: "Reported VQLS and closely related variational linear-solver results, as stated by the authors in the sources listed below (opened 24 December 2026).",
        headers: ["Year", "Authors", "Platform", "Size", "Reported result", "What it does not show"],
        rows: [
          ["2019", "Bravo-Prieto et al.", "Rigetti 16Q Aspen-4, via Quantum Cloud Services", "1024 × 1024 (10 qubits), Ising-inspired A", "Global cost reduced below 10⁻¹; noise prevented reaching zero", "A certified solution: by the κ² bound a cost of 0.1 certifies nothing once κ > 3.2"],
          ["2019", "Bravo-Prieto et al. (Supplement)", "Rigetti hardware", "32 × 32 (5 qubits)", "Local cost about 7 × 10⁻²; observable checks D(M)² up to about 0.01", "Behaviour beyond 5 qubits with the local cost on hardware"],
          ["2019", "Bravo-Prieto et al.", "Classical simulation", "Up to 2⁵⁰ × 2⁵⁰, κ = 20", "Local cost trainable at all sizes shown; heuristic scaling at worst linear in κ, log in 1/ε", "Hardness: the matrices are sums of 2n Pauli strings"],
          ["2019", "Xu et al.", "IBM quantum cloud device", "Not given in the abstract", "Solution fidelity 99.95%, authors’ value", "Scaling; size is not stated in the abstract"],
          ["2019", "Huang, Bharti, Rebentrost", "Classical simulation", "Up to 2³⁰⁰ × 2³⁰⁰", "Ansatz-tree method with provable guarantees claimed by the authors", "Advantage: cases chosen to be classically simulable"],
          ["2021", "Patil, Wang, Krstić", "Simulation, plus noise model of ibmq_16_melbourne", "4 to 8 qubits", "Dynamic ansatz with total resource cost up to 20% below a static ansatz", "Any run on physical hardware"],
          ["2019", "PennyLane demo (A. Mari)", "Simulator", "3 qubits, L = 3", "C_L from 0.0090 to 1.3 × 10⁻⁶ in 30 steps; sampled probability 0.0848 against exact 0.0845", "Hardware behaviour; it is a tutorial"],
        ],
      },
      after: [
        "Recent hardware papers on variational solvers for differential equations use far more qubits. Baumann and co-workers at ColibriTD (arXiv:2601.04439, revised February 2026) report runs of their variational method on IBM Heron R2 processors with circuits of up to 50 qubits, for example a lowest loss of 1.77 × 10⁻³ at 10,000 shots for an inviscid Burgers’ equation case on ibm_fez. That paper checks results against closed-form solutions and reports no comparison with a classical numerical solver. This page did not check how closely its loss follows the VQLS cost functions, so it is listed here as a related variational method, not as a VQLS record.",
      ],
    },
    {
      heading: "The classical baseline and a checklist for VQLS claims",
      body: [
        "For a symmetric positive definite matrix the classical reference is conjugate gradient. Shewchuk’s 1994 notes give the energy-norm error bound ‖e(i)‖_A ≤ 2((√κ − 1)/(√κ + 1))^i ‖e(0)‖_A, at most about ⌈½√κ ln(2/ε)⌉ iterations to reduce the error by a factor ε, Θ(m) work per iteration for m non-zero entries, and Θ(m√κ) overall. On this page’s matrix, with κ = 5.005 and ε = 10⁻¹⁰, the bound allows 27 iterations; the simulation on this page needed 4, because conjugate gradient in exact arithmetic finishes in at most as many steps as there are distinct eigenvalues, and A has four. It returned all eight entries of x, which VQLS cannot do cheaply.",
        "The 2025 survey by Morales and co-workers tabulates the quantum side: O(log(N) s² κ²/ε) for HHL, O(log(N) sκ polylog(sκ/ε)) for the inversion by linear combinations of unitaries in Fourier and Chebyshev bases due to Childs and co-workers, O(sκ log(1/ε)) for the discrete adiabatic method, which it presents as optimal, and O(N sκ log(1/ε)) for classical conjugate gradient. The survey’s κ rather than √κ for conjugate gradient is consistent with applying the method to a general matrix through the normal equations, whose condition number is κ²; for a positive definite matrix Shewchuk’s √κ applies. The survey also notes that the earlier hardware demonstrations it lists all ran HHL, on 2 × 2 systems, and that more recent implementations tend to focus on near-term algorithms. None of the fault-tolerant rows apply to VQLS, which has no proven iteration count at all.",
      ],
      bullets: [
        "Ask for κ. A reported cost means little without it: the certified infidelity is κ² or nκ² times the cost.",
        "Ask for L, the number of Pauli terms, and how the cost was measured. The circuit count grows like L², and shot counts per circuit decide the noise floor.",
        "Ask whether the matrix has structure a classical method also uses. Pauli sums with few terms on many qubits are exactly the matrices classical tensor-network and Krylov methods handle well.",
        "Ask what was read out. A trained circuit is useful only through the observables measured on it; a full solution vector costs about N repetitions.",
        "Separate simulation from hardware. Sizes like 2⁵⁰ or 2³⁰⁰ come from classical simulations of structured cases, while the VQLS hardware runs in the sources opened for this page use 10 qubits or fewer.",
        "Look for a classical comparison at the same size. Several recent variational papers report losses and fidelities but no runtime against a classical solver.",
      ],
      after: [
        "Open questions remain where the original paper left them. There is no proof that the number of optimisation steps grows slowly for any useful family of matrices; the heuristic fits in the 2019 paper range from roughly linear in n for an Ising-type matrix to about n^8.5 for random matrices. There is no account of how gate noise interacts with the κ² certificate at scale. And there is no published case where a VQLS-prepared state answers a question that a classical solver could not answer as fast.",
      ],
    },
  ],
  refs: [
    { title: "Variational Quantum Linear Solver (full text)", url: "https://arxiv.org/pdf/1909.05820", publisher: "arXiv:1909.05820, C. Bravo-Prieto, R. LaRose, M. Cerezo, Y. Subaşı, L. Cincio, P. J. Coles", note: "Opened 24 December 2026. Full-text PDF. Checked the definitions of the global and local costs (H_G, H_L), the bounds of Eq. 9 and Eq. 10 with ε as trace distance, the count of L(L − 1)/2 β terms and the Hadamard-overlap test on 2n + 1 qubits, the layered RY plus CZ ansatz (640 gates and 440 parameters for four layers at n = 50), the Rigetti 16Q Aspen-4 run on a 1024 × 1024 system with the cost below 10⁻¹, the 32 × 32 Supplement run near 7 × 10⁻², simulations up to 2⁵⁰ with κ = 20, the heuristic scaling statements and the n^8.5 random-matrix fit, and the Ising-inspired matrix with J = 0.1." },
    { title: "Variational Quantum Linear Solver (abstract page)", url: "https://arxiv.org/abs/1909.05820", publisher: "arXiv:1909.05820, Bravo-Prieto et al.", note: "Opened 24 December 2026. Abstract page. Checked the submission date of 12 September 2019, the current version v4 of 21 November 2023, the DOI 10.22331/q-2023-11-22-1188, and the abstract’s statements of the ε²/κ² bound, the 1024 × 1024 hardware run, the 2⁵⁰ × 2⁵⁰ simulations and the heuristic scaling." },
    { title: "Near-term quantum algorithms for linear systems of equations", url: "https://arxiv.org/abs/1909.07344", publisher: "arXiv:1909.07344, H.-Y. Huang, K. Bharti, P. Rebentrost", note: "Opened 24 December 2026. Abstract page. Checked the 16 September 2019 submission and 16 December 2019 v2, the classical-combination-of-quantum-states method and ansatz tree, the remark that some linear systems cause a different plateau problem for plateau-avoiding methods, and the numerical tests up to 2³⁰⁰ × 2³⁰⁰ on classically simulable cases." },
    { title: "Variational algorithms for linear algebra", url: "https://arxiv.org/abs/1909.03898", publisher: "arXiv:1909.03898, X. Xu, J. Sun, S. Endo, Y. Li, S. C. Benjamin, X. Yuan", note: "Opened 24 December 2026. Abstract page. Checked the 9 September 2019 submission, the DOI 10.1016/j.scib.2021.06.023, the ground-state formulation with Hamiltonian morphing and an adaptive ansatz, and the reported IBM cloud run with solution fidelity 99.95%; the abstract gives no problem size." },
    { title: "Cost Function Dependent Barren Plateaus in Shallow Parametrized Quantum Circuits", url: "https://arxiv.org/abs/2001.00550", publisher: "arXiv:2001.00550, M. Cerezo, A. Sone, T. Volkoff, L. Cincio, P. J. Coles", note: "Opened 24 December 2026. Abstract page. Checked the 2 January 2020 submission, the DOI 10.1038/s41467-021-21728-w, the assumption of alternating layered circuits of local 2-designs, the exponential gradient decay for global costs even at shallow depth, the at-worst polynomial decay for local costs at depth O(log n), and simulations up to 100 qubits." },
    { title: "Variational Quantum Linear Solver (PennyLane demo)", url: "https://www.pennylane.ai/demos/tutorial_vqls", publisher: "PennyLane Demos (Xanadu), A. Mari", note: "Opened 24 December 2026. Checked the demo’s matrix I + 0.2 X₀Z₁ + 0.2 X₀ with |b⟩ = H⊗H⊗H|000⟩, the single RY layer after Hadamards, gradient descent with learning rate 0.8 for 30 steps, the local cost falling from about 0.0090 to 1.3 × 10⁻⁶, and the 10⁶-shot comparison 0.0848 against 0.0845; the page dates the demo to November 2019 and shows a last update of 18 October 2026." },
    { title: "Variational Quantum Linear Solver with Dynamic Ansatz", url: "https://arxiv.org/pdf/2107.08606", publisher: "arXiv:2107.08606, H. Patil, Y. Wang, P. S. Krstić", note: "Opened 24 December 2026. Full-text PDF. Checked the layer-adding rule with a switching parameter, the noiseless PennyLane-qulacs and noisy ibmq_16_melbourne-model simulations of 4 to 8 qubits, the total resource cost up to 20% below a static ansatz, the parameter-shift cost of two evaluations per parameter, and that no physical hardware run is reported." },
    { title: "Quantum Linear System Solvers: A Survey of Algorithms and Applications", url: "https://arxiv.org/html/2411.02522v3", publisher: "arXiv:2411.02522, M. E. S. Morales, L. Pira, P. Schleich, K. Koor, P. C. S. Costa, D. An, A. Aspuru-Guzik, L. Lin, P. Rebentrost, D. W. Berry", note: "Opened 24 December 2026. HTML version v3, dated 10 January 2025. Checked Table I complexities for HHL, the LCU Fourier and Chebyshev inversion, QSVT, the discrete adiabatic method (presented as optimal) and classical conjugate gradient, and the statements that early hardware demonstrations used HHL on 2 × 2 systems while recent ones focus on near-term algorithms. The fetched text did not reach the survey’s Section VII on near-term solvers, so nothing here is attributed to that section." },
    { title: "An Introduction to the Conjugate Gradient Method Without the Agonizing Pain", url: "https://pages.stat.wisc.edu/~bwu62/771/shewchuk1994.pdf", publisher: "J. R. Shewchuk, Carnegie Mellon University, edition 1, 4 August 1994", note: "Opened 24 December 2026. Full PDF. Checked the energy-norm bound of Eq. 52 with the factor 2((√κ − 1)/(√κ + 1))^i, the iteration estimate ⌈½√κ ln(2/ε)⌉ in Section 10, the Θ(m) cost per iteration and the Θ(m√κ) total, and the symmetric positive definite requirement." },
    { title: "Solving nonlinear differential equations on noisy 156-qubit quantum computers", url: "https://arxiv.org/pdf/2601.04439", publisher: "arXiv:2601.04439, K. Baumann, Y. Mohdeb, R. Randrianarisoa, R. Katz, A. Boyle, F. Holweck (ColibriTD)", note: "Opened 24 December 2026. Full-text PDF, v2 revised 10 February 2026. Checked the IBM Heron R2 runs on ibm_marrakesh and ibm_fez with circuits of up to 50 qubits, the Burgers’ equation losses by shot stage including 1.77 × 10⁻³ at 10,000 shots, and that results are checked against analytical solutions with no classical-solver comparison." },
  ],
};
