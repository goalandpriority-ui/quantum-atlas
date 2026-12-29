import type { DeepProfile } from "../deepTypes";

export const grimsleyAdaptVqe2019Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "What “adaptive” and “exact” mean in the 2019 claim",
      body: [
        "The paper’s claim has two parts. The first is a procedure: an ansatz can be assembled one unitary at a time by asking the Hamiltonian which operator would lower the energy fastest from the current state. The second is a property of that procedure in simulation: because the loop only stops when every pool gradient is small, tightening the threshold keeps adding operators, and for the three molecules tested the energy approached the full configuration-interaction value as closely as the threshold demanded. The authors describe their goal as approximating FCI to arbitrary accuracy with a maximally compact sequence of unitary operators.",
        "Neither part is a theorem. The paper does not prove that the loop reaches the ground state for its pool, or bound how many rounds it takes. It shows, with numbers, that on LiH, BeH₂ and H₆ in noiseless simulation the loop reached errors far below chemical accuracy with fewer parameters than UCCSD. The results in the paper’s own words are “nearly exact” for BeH₂ and “accurate” for H₆, which is a fair reading of its Table 1 and Figure 2.",
        "The parameter vector grows by one entry per round, which is what Figure 1 of the paper draws. Five details of the printed algorithm recur in later work:",
      ],
      bullets: [
        "Pool: all unique spin-complemented generalised one- and two-body operators; its size is not stated.",
        "Operator form: τ = t − t†, anti-Hermitian, so e^(θτ) is unitary.",
        "Placement: each new exponential goes at one end of the product, so circuit order is selection order.",
        "Reuse: “growing the ansatz does not drain the pool”, so an operator can appear several times with separate angles.",
        "Stopping: L2 norm of the gradient vector below ε_m = 10⁻ᵐ, with m = 1, 2, 3 in the tests.",
      ],
    },
    {
      heading: "The selection gradient, checked on a single operator",
      body: [
        "If the current state is |ψ⟩ and e^(θA) is appended, the energy is E(θ) = ⟨ψ|e^(−θA) H e^(θA)|ψ⟩, using A† = −A. Differentiating at θ = 0 gives ⟨ψ|(HA − AH)|ψ⟩, the expectation value of the commutator [H, A]. Since H is Hermitian and A anti-Hermitian, [H, A] is Hermitian, so this slope is an ordinary observable. The paper derives this in its supplementary information.",
        "A check on the four-qubit model built for this page (defined in the next section but one): take the reference |0101⟩, whose energy is −4, and the pool operator A₁₂ = (i/2)(X₁Y₂ − Y₁X₂), which swaps an up and a down spin on qubits 1 and 2. Expanding the commutator and taking its expectation value gives ⟨0101|[H, A₁₂]|0101⟩ = 4. A finite-difference derivative of E(θ) at θ = 0 with step 10⁻⁶ gives 3.99999999989, the same number, so the formula and the simulation agree.",
        "Along this one direction the energy is an exact sinusoid. Fitting three values, E(0) = −4, E(π/8) = −2.292893 and E(π/4) = −1, gives E(θ) = −3 − cos 2θ + 2 sin 2θ, and the formula matches the simulated curve to within 2.2 × 10⁻¹⁵ at nine test angles. Its slope at zero is 2 × 2 = 4, the commutator value. Its minimum is −3 − √5 = −5.236068, at 2θ = −arctan 2, θ = −0.5536. So a single ADAPT round with this operator lowers the energy from −4 to −5.236068, recovering 1.236 of the 3.656 units of correlation energy in one parameter. ADAPT ranks operators by |g| and leaves the sign to the optimiser.",
        "The gradient is only a first-order guide: two operators with equal slopes can have different minima along their directions. In the one-parameter case above, A₁₂’s slope of 4 buys a drop of 1.236, which only the whole sinusoid reveals; the paper lists second-derivative (Hessian) information, to capture cooperative effects between operators, as future work.",
      ],
    },
    {
      heading: "The UCCSD baseline for LiH, BeH₂ and H₆, counted",
      body: [
        "The paper’s comparison is against UCCSD, so the size of that baseline matters. Only the LiH count is printed: 92 parameters, reducible to 64 by combining spin complements. The table recomputes it and extends the same count to the other two molecules, assuming all orbitals active (the paper mentions no frozen core) and, for H₆, the STO-3G basis with one orbital per hydrogen, which the paper does not state. Singles move one electron between occupied and virtual orbitals of the same spin; doubles move two, with same-spin pairs counted as C(occupied, 2) × C(virtual, 2) per spin and opposite-spin pairs as (occupied × virtual)².",
      ],
      table: {
        caption: "UCCSD parameter counts by spin orbital (counted for this page) beside the sizes printed in Grimsley et al. (2019). H₆ assumes STO-3G, which the paper does not state.",
        headers: ["Molecule", "Spatial orbitals (qubits)", "Electrons", "Singles", "Same-spin doubles", "Opposite-spin doubles", "UCCSD total", "Sizes printed in the paper"],
        rows: [
          ["LiH", "6 (12)", "4", "16", "12", "64", "92", "92 parameters (64 with spin complements); Hilbert space 4,096, relevant subspace 225"],
          ["BeH₂", "7 (14)", "6", "24", "36", "144", "204", "Hilbert space 16,384, neutral subspace 1,225"],
          ["Linear H₆", "6 (12) assumed", "6", "18", "18", "81", "117", "Not stated"],
        ],
      },
      after: [
        "The count reproduces the paper’s 92 for LiH exactly, which confirms the counting convention. One way to arrive at 64 is to merge each opposite-spin double with its spin complement: of the 64 opposite-spin doubles, 8 are their own complement (same spatial orbitals for both electrons) and the other 56 form 28 pairs, and 92 − 28 = 64. The paper does not spell out which merging it used, so this is a reconstruction, not a quote. The subspace sizes check out too: 225 = C(6,2)² and 1,225 = C(7,3)².",
        "Against these baselines, “fewer than half” for LiH means fewer than 46 parameters, and the H₆ result means that 117 operators of a STO-3G UCCSD (if that basis was used) still miss chemical accuracy along the curve. The ADAPT pool is also generalised, adding excitations among occupied and among virtual orbitals that UCCSD leaves out, so each round screens more operator types than UCCSD contains.",
      ],
    },
    {
      heading: "A four-qubit ADAPT run traced round by round",
      body: [
        "The model, chosen to differ from the fermion chains on the ADAPT-VQE algorithm page and the H₂ of the Project: VQE for H2 lesson, is an open chain of four spins with anisotropic exchange and a field on the first site: H = Σᵢ (XᵢXᵢ₊₁ + YᵢYᵢ₊₁ + 1.5 ZᵢZᵢ₊₁) + 0.5 Z₁, with i = 1, 2, 3. It has 10 Pauli strings with coefficient 1-norm 11. Exact diagonalisation gives E₀ = −7.655690 and a gap of 2.605585 to the next level. The reference is the Néel state |0101⟩ with energy −4 (three bonds at −1.5 each, plus 0.5 from the field), so the correlation energy is −3.655690, 47.8% of the total; the reference overlaps the ground state with probability 0.2144.",
        "For each of the 6 qubit pairs (i, j) it contains the exchange generator Aᵢⱼ = (i/2)(XᵢYⱼ − YᵢXⱼ) and three dressed copies multiplied by Z on one or both of the other qubits, 24 operators in all. Every one conserves the number of up spins, as the paper’s pool conserves electron number; the copies whose Z gates sit on every qubit between the pair (the bare operator for neighbours) are exactly Jordan–Wigner fermionic hops. Numbers below were computed for this page (NumPy 2.5.3, SciPy 1.18.1, 29 December 2026), re-optimising with BFGS from the previous angles plus a new angle at zero.",
      ],
      table: {
        caption: "ADAPT on the four-qubit chain with the 24-operator pool (noiseless simulation for this page). Gradient norm and largest |g| are measured before the operator is added; error and ground-state fidelity are after re-optimisation.",
        headers: ["Round", "Gradient norm", "Largest |g| (tied operators)", "Operator added", "Parameters", "Energy error after round", "Fidelity after round"],
        rows: [
          ["0 (reference)", "—", "—", "—", "0", "3.656", "0.2144"],
          ["1", "13.8564", "4.0000 (12 tied)", "A₁₂", "1", "2.420", "0.3686"],
          ["2", "9.2038", "4.0000 (2 tied)", "A₃₄", "2", "0.5336", "0.9287"],
          ["3", "7.6779", "2.4427 (2 tied)", "A₁₂ with Z₃", "3", "0.3104", "0.9650"],
          ["4", "6.6110", "2.7316 (2 tied)", "A₂₃ with Z₁", "4", "7.845 × 10⁻⁴", "0.9999"],
          ["5", "0.3389", "0.1376 (2 tied)", "A₂₃", "5", "below 10⁻¹⁴", "1.0000"],
          ["Check", "below 10⁻⁴", "—", "stop", "5", "—", "—"],
        ],
      },
      after: [
        "Round 1 shows two things the paper’s molecules hide. At the reference, 12 of the 24 gradients are nonzero and all 12 have the same size, 4, because the Néel state looks the same to every nearest-neighbour exchange; ties are broken here by pool order, a choice the paper never needs to discuss. And the other 12, the operators acting on non-adjacent pairs, have exactly zero gradient at the reference, because one application of H cannot connect |0101⟩ to the states they produce. They become nonzero only after the state is entangled: 16 nonzero gradients in round 2, 22 in round 3, all 24 by round 4. This is the effect the paper uses to explain why lexical orderings start badly.",
        "Round 2 is the big step: the error falls from 2.420 to 0.5336 and the fidelity from 0.37 to 0.93, as the exchange on bond 3–4 combines with the first. The final five angles are −0.9118, −0.8982, 0.2027, 0.2157 and −0.0114; the last operator has a tiny angle yet removes the remaining 7.8 × 10⁻⁴ of error. The five BFGS runs used 465 energy-and-gradient evaluations in all.",
        "The pool contains redundancy that the gradient step cannot see by itself. In the sector with two up spins, the doubly dressed copy of each exchange generator equals minus the bare one, because the two spectator qubits always hold one up and one down spin, so Z⊗Z = −1 on them. The simulation confirms the identity, and it is why every later round shows exactly two tied operators. The effective pool has 18 distinct directions, not 24, a small version of the overcompleteness that Tang and co-authors later pointed out in the paper’s fermionic pool.",
      ],
    },
    {
      heading: "Figure 3 in miniature: does the order of operators matter?",
      body: [
        "The paper’s Figure 3 plots energy against parameter count for BeH₂ at 2.39 Å and shows ADAPT converging much faster than random and lexical orderings. The same comparison on the four-qubit model takes seconds. Each fixed ordering below uses operators from the same 24-operator pool, starting every angle at zero (the Hartree–Fock-like start) and optimising with BFGS; the random rows use 20 random subsets drawn with NumPy’s generator and seed 2026.",
      ],
      table: {
        caption: "Energy error for different operator orderings on the four-qubit chain, all from the same pool (noiseless simulation for this page). Naive CNOT counts assume two commuting Pauli exponentials per operator at 2(w − 1) CNOTs each for Pauli weight w.",
        headers: ["Ordering", "Operators (parameters)", "Energy error", "Naive CNOTs"],
        rows: [
          ["ADAPT selection order", "5", "below 10⁻¹⁴", "28"],
          ["Lexical, first 5 of the pool", "5", "2.028", "36"],
          ["Lexical, first 10 to 16", "10 to 16", "0.8527 at every length", "76 to 128"],
          ["Lexical, first 17", "17", "5.7 × 10⁻¹³", "132"],
          ["Random 5 of 24 (20 draws)", "5", "median 1.744; 3 of 20 below 10⁻³", "varies"],
          ["Random 10 of 24 (20 draws)", "10", "below 10⁻³ in 20 of 20", "varies"],
          ["ADAPT’s 5 operators in all 120 orders", "5", "exact in 44 of 120; median 0.2056, worst 0.4854", "28"],
          ["Whole pool once, lexical", "24", "1.5 × 10⁻¹²", "192"],
        ],
      },
      code: {
        caption: "ADAPT-VQE on the four-qubit chain with the 24-operator pool. Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3 (SciPy 1.18.1); its printed output is quoted after the listing.",
        lines: [
          "import numpy as np, itertools as it",
          "from scipy.optimize import minimize; from scipy.linalg import expm",
          "P = {'I': np.eye(2), 'X': np.array([[0, 1], [1, 0]]), 'Y': np.array([[0, -1j], [1j, 0]]), 'Z': np.diag([1, -1])}",
          "def op(d):  # Pauli string on 4 qubits from {qubit: letter}",
          "    m = np.eye(1)",
          "    for q in range(4): m = np.kron(m, P[d.get(q, 'I')])",
          "    return m",
          "H = sum(op({i: a, i + 1: a}) * c for i in range(3) for a, c in [('X', 1), ('Y', 1), ('Z', 1.5)]) + 0.5 * op({0: 'Z'})",
          "E0 = np.linalg.eigvalsh(H)[0]; ref = np.zeros(16); ref[0b0101] = 1; pool, names, ops, th = [], [], [], []",
          "for i, j in it.combinations(range(4), 2):",
          "    rest = [k for k in range(4) if k not in (i, j)]",
          "    for z in [{}, {rest[0]: 'Z'}, {rest[1]: 'Z'}, {rest[0]: 'Z', rest[1]: 'Z'}]:",
          "        pool.append(0.5j * (op({i: 'X', j: 'Y', **z}) - op({i: 'Y', j: 'X', **z})))",
          "        names.append(f'A{i+1}{j+1}' + ''.join(f'z{k+1}' for k in z))",
          "def psi(th, ops):",
          "    v = ref.astype(complex)",
          "    for t, a in zip(th, ops): v = expm(t * a) @ v",
          "    return v",
          "energy = lambda th, ops: np.real(psi(th, ops).conj() @ H @ psi(th, ops))",
          "while True:",
          "    v = psi(th, ops); g = np.array([np.real(v.conj() @ (H @ a - a @ H) @ v) for a in pool])",
          "    print(f'params {len(th)}  error {energy(th, ops) - E0:.3e}  |g| {np.linalg.norm(g):.4f}')",
          "    if np.linalg.norm(g) < 1e-3: break",
          "    k = int(np.argmax(abs(g))); ops.append(pool[k]); print('  add', names[k])",
          "    th = list(minimize(energy, th + [0.0], args=(ops,), method='BFGS', options={'gtol': 1e-10}).x)",
        ],
      },
      after: [
        "Two lessons carry over to the paper. First, the selection, not only the operator set, is what makes the ansatz short: the same five operators in a random order reach the exact energy in only 44 of 120 permutations when started from zero angles. Second, lexical order fails for the reason the paper gives: the first 12 lexical operators all act on qubit 1 and the next 4 are copies of A₂₃, and the energy stays stuck at an error of 0.8527 from 10 to 16 operators (with ten random restarts as well as the zero start for 14 to 16), until A₂₄ enters at position 17.",
        "Random subsets of 10 do well here only because the two-up-spin sector has 6 states; in LiH’s 225-state and BeH₂’s 1,225-state spaces random selection is not that lucky, which is what the paper’s Figure 3 shows. The listing runs the ADAPT row and printed: params 0, error 3.656e+00, |g| 13.8564, add A12; params 1, error 2.420e+00, |g| 9.2038, add A34; params 2, error 5.336e-01, |g| 7.6779, add A12z3; params 3, error 3.104e-01, |g| 6.6110, add A23z1; params 4, error 7.845e-04, |g| 0.3389, add A23; params 5, error 8.882e-15, |g| 0.0000.",
      ],
    },
    {
      heading: "Fewer parameters is not fewer gates: the pool decides",
      body: [
        "The paper measures compactness mainly by parameter count. A second run on the same model shows why later papers switched to counting CNOT gates and measurements. Here the pool keeps only the 6 bare exchange generators, one per qubit pair, with no Z dressing. ADAPT then picks A₁₂, A₃₄, A₂₃, A₁₄, A₁₃ and A₂₃ again, six parameters with one operator reused, the case the paper allows by never draining the pool. The energy errors after each round are 2.420, 0.5336, 0.3611, 0.2252, 0.2047 and finally below 10⁻¹⁴, and the gradient norms before each addition are 6.9282, 5.2514, 1.7916, 1.4484, 0.3117 and 0.5022.",
        "That norm sequence contains a small false trough. Before round 5 the norm is 0.3117 while the energy error is still 0.2252; a threshold of 0.35, looser than the paper’s ε₁ = 0.1 but of the same kind, would have stopped there, 6% of the correlation energy short. The norm then rises to 0.5022 before the last operator finishes the job. The paper’s H₆ jump at 2.5 Å with ε = 10⁻² is the same phenomenon in a real molecule.",
      ],
      table: {
        caption: "Two pools on the four-qubit chain (noiseless simulation for this page). Gradient evaluations count one per pool operator per round, including the final check. Commutator strings are the Pauli-string terms of [H, A] summed over the pool for one round.",
        headers: ["Pool", "Pool size", "Parameters to exact", "Naive CNOTs", "Gradient evaluations in the run", "Commutator strings per round (distinct)"],
        rows: [
          ["Bare exchange only", "6", "6 (A₂₃ used twice)", "24", "42", "52"],
          ["Exchange plus Z-dressed copies", "24", "5", "28", "144", "232 (68)"],
          ["Energy measurement alone, for scale", "—", "—", "—", "—", "10 strings in H"],
        ],
      },
      after: [
        "The bigger pool saves one parameter but costs more gates, because dressed operators are higher-weight Pauli strings, and it multiplies the gradient bill by more than three. Tang and co-authors’ qubit-ADAPT paper documents the molecular version: in their appendix, fermionic ADAPT used 11, 30 and 91 parameters for H₄, LiH and H₆, but 2,208, 6,824 and 28,632 counted CNOTs, about 201, 228 and 315 CNOTs per parameter (ratios computed for this page). Their qubit pool, at an estimated 6 CNOTs per operator, trades more parameters for about ten times fewer gates on H₆, so parameter count is a poor proxy for circuit depth.",
      ],
    },
    {
      heading: "How the follow-up papers changed each step, in their own numbers",
      body: [
        "Most later work keeps the 2019 loop and replaces one part. Pool: Tang and co-authors proved that complete pools can have 2n − 2 operators and wrote that the points about completeness “were not appreciated in the original paper”. Landscape: Grimsley and co-authors (arXiv 2204.07179, published 2023) argued that ADAPT does not remove local minima but that its gradient-guided growth starts far better than random initialisation and can move past traps. Target: Feniou and co-authors’ Overlap-ADAPT reached chemical accuracy for H₆ at 3 Å with 40 operators and 630 CNOTs from a CIPSI target, against more than 150 operators they cite for a QEB-ADAPT run.",
        "Optimiser: NoVa-ADAPT (Tang and co-authors, Physical Review Research, 2025) sets each new coefficient from the measured gradient without re-optimising; for H₄ at 3 Å with a qubit pool they report ADAPT-VQE trapped after its second operator while NoVa-ADAPT reached chemical accuracy with more operators. Size: Pruned-ADAPT (Vaquero-Sabater, Carreras and Casanova, 2025) removes fading operators and cut the count for chemical accuracy from about 35 to 26 for linear H₄ at 3.0 Å in the 3-21G basis, in idealised simulations.",
        "The measurements: Ikhtiarudin and co-authors (arXiv 2507.16879, 2025) reuse Pauli measurements between the energy and gradient steps and group commuting strings, reporting average shot use of 32.29% of a naive scheme across their test molecules. The whole stack at once: Ramôa, Anastasiou, Santos, Mayhall, Barnes and Economou combined a coupled-exchange pool with TETRIS batching, better gradient measurement and Hessian recycling into CEO-ADAPT-VQE*, and compared it directly with the original generalised-singles-and-doubles ADAPT at the point where each reaches chemical accuracy.",
      ],
      table: {
        caption: "Original ADAPT-VQE (generalised singles and doubles pool) against CEO-ADAPT-VQE*, as reported by Ramôa et al. in Table I of arXiv 2407.08696. Measurement cost is their count of noiseless energy evaluations, which they describe as a lower bound; the ratio column is computed for this page.",
        headers: ["Molecule (geometry)", "Quantity", "Original ADAPT", "CEO-ADAPT-VQE*", "Ratio"],
        rows: [
          ["LiH (3 Å)", "CNOT count", "392", "107", "27.3%"],
          ["LiH (3 Å)", "CNOT depth", "384", "30", "7.8%"],
          ["LiH (3 Å)", "Measurement cost", "50,468", "560", "1.1%"],
          ["H₆ (1.5 Å)", "CNOT count", "6,896", "812", "11.8%"],
          ["H₆ (1.5 Å)", "CNOT depth", "6,586", "282", "4.3%"],
          ["H₆ (1.5 Å)", "Measurement cost", "654,899", "10,857", "1.7%"],
          ["BeH₂ (2 Å)", "CNOT count", "2,192", "288", "13.1%"],
          ["BeH₂ (2 Å)", "CNOT depth", "1,909", "95", "5.0%"],
          ["BeH₂ (2 Å)", "Measurement cost", "520,225", "2,197", "0.4%"],
        ],
      },
      after: [
        "Every entry is a simulation; the original algorithm’s 6,896 CNOTs for H₆ at 1.5 Å would be far beyond any device’s noise budget. Ramôa and co-authors also report that CEO-ADAPT-VQE* stays within about a factor of 4 of UCCSD-VQE’s measurement cost for LiH, roughly matches it for BeH₂, and is about 29 times costlier for H₆, where UCCSD does not reach chemical accuracy at all.",
      ],
    },
    {
      heading: "Hardware so far: an 8-qubit benzene test on an IBM processor",
      body: [
        "The 2019 paper ran nothing on hardware. A useful later check is Carreras, Casanova and Orús (arXiv 2506.03995, June 2025, DOI 10.1039/D5CP03907J). They took benzene in an active space of 4 electrons in 4 orbitals, 8 qubits under Jordan–Wigner, and compressed its Hamiltonian from 1,057 Pauli terms to 233 by thresholding, keeping 22.0% of the terms (computed for this page) with natural orbitals bringing the energy closer to the exact value. They used qubit-ADAPT because its circuits are much shallower than fermionic ADAPT’s, cut the pool from 14 to 6 operators with symmetry, and report that 6 operators suffice where UCCSD uses 64.",
        "With 7 operators and their optimised CNOT orientation, the qubit-ADAPT circuit has 54 CNOTs and a logical depth of 54, growing to a depth of 253 after compilation to the device’s native gates; the fermionic-ADAPT circuit with 7 operators has 932 CNOTs and a logical depth of 1,111. The IBM Torino runs used 9,000 shots per measurement and 30 runs per ansatz size, some with Qiskit’s error mitigation including zero-noise extrapolation.",
        "Two details limit what the test shows. Operator selection and amplitude optimisation were done in classical simulation; the processor only evaluated energies of the resulting circuits. And the measured energies were biased upwards with errors that grew as operators were added; zero-noise extrapolation lowered the average error but increased the spread sharply. Many deviations exceeded the whole 53.9 mHa correlation energy. The authors conclude that reliable VQE optimisation on current hardware remains unfeasible and estimate that coherence times would need to improve by about two orders of magnitude.",
      ],
    },
    {
      heading: "Common misreadings of the paper, and the questions it left open",
      body: [
        "Several claims attached to the paper do not come from its text.",
      ],
      bullets: [
        "“ADAPT-VQE gives exact energies.” It refers to noiseless simulations of three small molecules; the paper has no convergence proof and no hardware result.",
        "“ADAPT always uses fewer parameters than UCCSD.” The paper says so for LiH at every threshold and for BeH₂ at the tighter thresholds, but for H₆ only “at most bond distances” with ε = 10⁻², and the loose runs were less accurate than UCCSD for LiH and H₆.",
        "“Fewer parameters means a shallower circuit.” Each fermionic operator compiles to hundreds of CNOTs; Tang and co-authors counted 28,632 for 91 parameters on H₆, and this page’s four-qubit run shows a pool with fewer parameters using more CNOTs.",
        "“ADAPT is cheap to run.” The authors predicted the opposite for measurements; Ramôa and co-authors count 654,899 noiseless energy evaluations for the original algorithm on H₆.",
        "“The gradient norm tells you the error.” The paper’s H₆ trough at 2.5 Å, and this page’s norm of 0.31 at an error of 0.23, show it does not.",
        "Open: how rounds grow for molecules beyond exact classical reach; whether small noisy gradients near convergence can be resolved with affordable shots; which pools are complete, symmetric and cheap at once; and whether any ADAPT run can beat classical methods such as coupled cluster on a problem that matters. No source checked here claims that.",
      ],
    },
  ],
  refs: [
    { title: "An adaptive variational algorithm for exact molecular simulations on a quantum computer (arXiv abstract page)", url: "https://arxiv.org/abs/1812.11173", publisher: "arXiv", note: "Opened 29 December 2026. Confirmed the title, the four authors, submission on 28 December 2018, version 2 of 13 July 2019, the DOI 10.1038/s41467-019-10988-2, and the abstract’s claims about compact ansätze and outperforming UCCSD in simulation." },
    { title: "An adaptive variational algorithm for exact molecular simulations on a quantum computer (full text)", url: "https://arxiv.org/pdf/1812.11173", publisher: "arXiv", note: "Opened 29 December 2026. Full text read. Checked the Virginia Tech affiliations, the numbered algorithm steps, the spin-complemented generalised pool, τ = t − t†, the pool not being drained, the thresholds ε = 10⁻¹ to 10⁻³, Table 1’s average errors, the 92 and 64 UCCSD parameter counts for LiH, the subspace sizes, the H₆ jumps at 1.8 Å and 2.5 Å and the false gradient trough, Figure 3’s ordering comparison, the use of Psi4, OpenFermion and SciPy BFGS, and the statements on measurement cost and future work." },
    { title: "An adaptive variational algorithm for exact molecular simulations on a quantum computer (journal version in PubMed Central)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6614426/", publisher: "Nature Communications, via PubMed Central", note: "Opened 29 December 2026. Checked publication in Nature Communications volume 10, page 3007, on 8 July 2019, received 4 January 2019 and accepted 6 June 2019; the per-molecule parameter statements for Figure 2; the Figure 3 caption for BeH₂ at 2.39 Å; and the data and code availability statements." },
    { title: "qubit-ADAPT-VQE: An adaptive algorithm for constructing hardware-efficient ansatze on a quantum processor", url: "https://arxiv.org/pdf/1911.10205", publisher: "arXiv (published in PRX Quantum, DOI 10.1103/PRXQuantum.2.020310)", note: "Opened 29 December 2026. Full text read, and the abstract page checked for authors (Tang, Shkolnikov, Barron, Grimsley, Mayhall, Barnes, Economou) and DOI. Checked the Pauli-string pool with Z chains removed, the minimal complete pools of 2n − 2 operators and their inductive construction, the appendix table of fermionic ADAPT parameters (11, 30, 91) and counted CNOTs (2,208, 6,824, 28,632) for H₄, LiH and H₆, the estimate of 6 CNOTs per qubit-ADAPT operator, and the remarks on the original paper’s overcomplete pool." },
    { title: "ADAPT-VQE is insensitive to rough parameter landscapes and barren plateaus", url: "https://arxiv.org/abs/2204.07179", publisher: "arXiv (DOI 10.1038/s41534-023-00681-0)", note: "Opened 29 December 2026. Checked the authors, submission on 14 April 2022, the DOI, and the abstract’s statements that ADAPT does not remove local minima but gives a much better starting point than random initialisation and can move past traps by adding operators." },
    { title: "Overlap-ADAPT-VQE: Practical Quantum Chemistry on Quantum Computers via Overlap-Guided Compact Ansätze", url: "https://arxiv.org/pdf/2301.10196", publisher: "arXiv (DOI 10.1038/s42005-023-01312-y)", note: "Opened 29 December 2026. Full text read, and the abstract page checked for authors and dates (January to June 2023). Checked the 40-operator, 630-CNOT CIPSI-Overlap-ADAPT result for H₆ at 3 Å against more than 150 operators cited for standard ADAPT, the 34-operator BeH₂ result against more than 50, and the discussion of ADAPT falling into local minima and over-parameterising." },
    { title: "Reducing the Resources Required by ADAPT-VQE Using Coupled Exchange Operators and Improved Subroutines", url: "https://arxiv.org/pdf/2407.08696v2", publisher: "arXiv (DOI 10.1038/s41534-025-01039-4)", note: "Opened 29 December 2026. Full text read (first 100,000 characters), and the abstract page checked for authors, submission on 11 July 2024 and DOI. Checked Table I’s CNOT counts, CNOT depths and measurement costs for original ADAPT and CEO-ADAPT-VQE* on LiH, H₆ and BeH₂, the headline reductions of up to 88%, 96% and 99.6%, the lower-bound definition of measurement cost, and the comparison with UCCSD-VQE." },
    { title: "Shot-Efficient ADAPT-VQE via Reused Pauli Measurements and Variance-Based Shot Allocation", url: "https://arxiv.org/pdf/2507.16879", publisher: "arXiv", note: "Opened 29 December 2026. Full text read. Checked the authors (Ikhtiarudin and co-authors), the July 2025 date, the statement that shot overhead is a major challenge for ADAPT-VQE, and the reported average shot use of 32.29% with grouping plus reuse and 38.59% with grouping alone." },
    { title: "Limitations of Quantum Hardware for Molecular Energy Estimation Using VQE", url: "https://arxiv.org/html/2506.03995v1", publisher: "arXiv (DOI 10.1039/D5CP03907J)", note: "Opened 29 December 2026. Full text read in HTML, and the abstract page checked for authors (Carreras, Casanova, Orús), submission on 4 June 2025 and DOI. Checked the benzene 4-electron, 4-orbital active space on 8 qubits, the 1,057 to 233 term compression, the 14 to 6 operator pool, the CNOT and depth tables for qubit and fermionic ADAPT, IBM Torino with 9,000 shots and 30 runs, classical operator selection, the 53.9 mHa correlation energy and the conclusion on current hardware." },
    { title: "Nonvariational ADAPT algorithm for quantum simulations", url: "https://par.nsf.gov/servlets/purl/10629693", publisher: "Physical Review Research 7, 023275 (2025), via NSF Public Access Repository", note: "Opened 29 December 2026. Checked the authors (Tang, Chen, Biswas, Magann, Arenz, Economou), publication on 17 June 2025, the gradient-set coefficients without re-optimisation, and the H₄ results: 11 operators for ADAPT-VQE at 1.5 Å, and ADAPT-VQE trapped after its second operator at 3 Å with a qubit pool while NoVa-ADAPT reached chemical accuracy." },
    { title: "Pruned-ADAPT-VQE: Compacting Molecular Ansätze by Removing Irrelevant Operators", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12461939", publisher: "Journal of Chemical Theory and Computation 21(18), 8720–8728 (2025), via PubMed Central", note: "Opened 29 December 2026. Checked the authors (Vaquero-Sabater, Carreras, Casanova), publication on 6 September 2025, the three causes of irrelevant operators named, the reduction from about 35 to 26 operators for linear H₄ at 3.0 Å in 3-21G, and the caveat that all simulations were idealised." },
    { title: "Recent Developments and Perspectives in Variational Quantum Eigensolvers for Molecular Electronic Structure: Methods, Tradeoffs, and Benchmarking", url: "https://arxiv.org/abs/2602.11384", publisher: "arXiv", note: "Opened 29 December 2026. Also read the HTML full text of version 1. Checked the authors (Harville, Khurana, Grizzi, Liu), submission on 11 February 2026 and revision on 17 July 2026, its sections on ADAPT-VQE and qubit-ADAPT, the parameter-versus-CNOT trade-off it describes, and its conclusion that less work has gone into improving pools for accuracy." },
  ],
};
