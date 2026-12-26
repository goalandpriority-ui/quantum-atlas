import type { DeepProfile } from "../deepTypes";

export const quantumSubspaceExpansion: DeepProfile = {
  checkedOn: "December 26, 2026",
  sections: [
    {
      heading: "The projected eigenproblem, and why a noisy reference still cannot undershoot E₀",
      body: [
        "Write the trial operator as C = Σⱼ cⱼ Oⱼ. For a pure reference |ψ⟩ the trial state is C|ψ⟩ and its energy is the Rayleigh quotient c†Hc / c†Sc with Hᵢⱼ = ⟨ψ|Oᵢ† H Oⱼ|ψ⟩ and Sᵢⱼ = ⟨ψ|Oᵢ† Oⱼ|ψ⟩. Making this stationary gives the generalised eigenvalue problem H c = E S c, the equation McClean, Schwartz, Carter and de Jong write as H C = S C E in their 2016 paper. Because the K trial vectors Oⱼ|ψ⟩ are genuine states, the problem is an ordinary Rayleigh–Ritz projection: the k-th root is never below the k-th exact eigenvalue (the interlacing theorem), and the lowest root is never above ⟨ψ|H|ψ⟩, since c = (1, 0, …, 0) is allowed.",
        "On hardware the reference is a mixed state ρ = Σₘ λₘ |m⟩⟨m|, and the measured matrices are Hᵢⱼ = Tr(ρ Oᵢ† H Oⱼ) and Sᵢⱼ = Tr(ρ Oᵢ† Oⱼ). A short argument shows the ground-state bound survives. For any c, c†(H − E₀S)c = Σₘ λₘ ⟨m|C†(H − E₀)C|m⟩, and every term is non-negative because H − E₀ has no negative eigenvalues. So H − E₀S is positive semidefinite and no generalised eigenvalue lies below E₀. The worked example checks this for every operator set and noise level: the smallest margin found was −1.2 × 10⁻¹⁴, which is rounding.",
        "The excited-state guarantee does not survive. A coefficient vector now acts on every component |m⟩ of the mixture at once, and two orthogonal coefficient vectors can each steer part of the mixture toward the ground state. The second root can then sit below E₁. That is not a numerical accident but a property of the mixed-state problem, and it is one source of the “spurious states” that Colless and co-authors reported.",
        "In practice S is close to singular, so the solver uses canonical orthogonalisation: diagonalise S = V diag(s) V†, keep the columns with sₖ > ε, rescale them by 1/√sₖ, and diagonalise the transformed H. Epperly, Lin and Nakatsukasa (SIAM Journal on Matrix Analysis and Applications, 2022) note that this is Löwdin’s method, rediscovered several times, and they analyse when it is stable.",
      ],
    },
    {
      heading: "Four-spin worked example, traced step by step",
      body: [
        "The example is chosen for this page and differs from the two-qubit Hamiltonian on the VQE page, the eight-spin Ising chain on the quantum Krylov page and the kicked Ising circuit on the error-mitigation page. It is an open chain of four spins with XX + YY + 0.5 ZZ couplings between neighbours and a transverse field of 0.6 on every spin. The field breaks conservation of total Z spin, but the global flip Π = XXXX still commutes with H, which gives a symmetry to test the noise argument against.",
        "The reference circuit has three layers of RY rotations on all four qubits, with a CNOT ladder (0→1, 1→2, 2→3) between layers: 12 RY gates, 6 CNOTs and 12 angles. Its angles were optimised without noise by BFGS from 40 random starts, keeping the best. The noisy state is then computed as a 16 × 16 density matrix, with a depolarising channel after every gate: probability p₂ on the two qubits of each CNOT and p₂/10 on the qubit of each rotation. These rates are illustrations, not a device’s.",
      ],
      table: {
        caption: "Trace of the worked example at p₂ = 0.01 with the 26-operator set (I, the 13 Hamiltonian terms and their non-duplicate products with Π). QuantumAtlas NumPy and SciPy simulation, run on 26 December 2026.",
        headers: ["Step", "Quantity", "Value"],
        rows: [
          ["1", "Pauli terms in H; sum of |coefficients|", "13; 9.9"],
          ["2", "Exact E₀, E₁, E₂", "−5.426719, −4.357500, −3.500000"],
          ["3", "Sector sizes under Π; parity of E₀ and E₁", "8 even + 8 odd; even and odd"],
          ["4", "Noise-free VQE energy, error, ground-state overlap", "−5.306271, 0.120448, 0.982811"],
          ["5", "Noisy state: purity Tr(ρ²), ground-state fidelity", "0.8981, 0.9312"],
          ["6", "Raw energy error Tr(ρH) − E₀", "0.3763"],
          ["7", "Operators K; independent entries of H and S", "26; 702"],
          ["8", "Distinct Pauli strings; qubit-wise commuting settings", "119; 41"],
          ["9", "Condition number of S; directions kept at ε = 10⁻¹⁰", "2.5 × 10³; 26 of 26"],
          ["10", "Lowest root minus E₀", "0.0108 (35 times below step 6)"],
        ],
      },
      after: [
        "Two details in the trace matter later. Without noise the same 26 vectors span only 8 directions, because every operator in the set commutes with Π and the even sector has only 8 states; S then has 18 eigenvalues at rounding level and the threshold removes them. With noise the odd-sector part of ρ adds independent directions and all 26 survive.",
      ],
    },
    {
      heading: "Which operators help: seven expansion sets against noise",
      body: [
        "The table compares seven operator lists on the same noisy states. {I} is the raw VQE energy. {I, Π} contains the parity projector (I + Π)/2 in its span, so it reproduces symmetry verification, the idea McClean, Jiang, Rubin, Babbush and Neven develop with stabilizers and symmetries in their 2020 paper. LR is the linear-response list of Colless et al.: I plus every single-qubit Pauli. H-terms is I plus the 13 Pauli terms of H. The last set adds all nearest-neighbour two-qubit Paulis to LR.",
      ],
      table: {
        caption: "Lowest-root error (root minus E₀) for exact matrices, threshold 10⁻¹⁰. K is the number of operators. QuantumAtlas simulation, run on 26 December 2026.",
        headers: ["p₂", "Fidelity", "{I}, K=1", "{I, Π}, K=2", "LR, K=13", "LR with Π copies, K=26", "H-terms, K=14", "H-terms with Π copies, K=26", "LR + two-qubit, K=40"],
        rows: [
          ["0", "0.9828", "0.1204", "0.1204", "0.1196", "0.1196", "below 10⁻¹²", "below 10⁻¹²", "below 10⁻¹²"],
          ["0.005", "0.9567", "0.2497", "0.1846", "0.2485", "0.1840", "0.0144", "0.0053", "0.0135"],
          ["0.01", "0.9312", "0.3763", "0.2493", "0.3721", "0.2482", "0.0285", "0.0108", "0.0272"],
          ["0.02", "0.8821", "0.6216", "0.3799", "0.6080", "0.3767", "0.0571", "0.0219", "0.0553"],
          ["0.05", "0.7492", "1.2977", "0.7809", "1.2463", "0.7661", "0.1466", "0.0571", "0.1445"],
          ["0.1", "0.5692", "2.2452", "1.4660", "2.1189", "1.4236", "0.3108", "0.1224", "0.3086"],
        ],
      },
      after: [
        "Three patterns stand out. First, the single-qubit LR list hardly moves the ground energy. The reason is the symmetry: the ground state is even, the operators Yᵢ and Zᵢ anticommute with Π and send |ψ⟩ into the odd sector, so only I and the four Xᵢ can help, and five vectors in an eight-dimensional sector are not enough. In Colless’s two-qubit H₂ experiment the same list overfills a four-dimensional space, which is one reason it worked so well there.",
        "Second, using the Hamiltonian’s own terms works far better, because their span contains H|ψ⟩, so the list includes one step of a Krylov expansion. At four qubits its 14 vectors fill the whole even sector, which is why the noise-free error vanishes. That is a small-system effect, so the same comparison was repeated on six spins (64 states, sectors of 32) with the same ansatz pattern (18 angles, 10 CNOTs, 20 starts). There the noise-free VQE error is 0.4140 and the H-terms list (K = 22) lowers it to 0.0810; at p₂ = 0.01 the raw error 0.8297 drops to 0.1604, with {I, Π} at 0.5017 and LR at 0.7888. At p₂ = 0.01 the H-terms gain shrinks from a factor of 13 on four spins to about 5 on six, once the subspace can no longer fill a sector.",
        "Third, mixing the symmetry into a good list adds to it: H-terms with Π copies divides the H-terms error by 2.5 to 2.7 at every noise level. The best error still grows with p₂ from 0.0053 to 0.1224, about in proportion, so the expansion damps the noise rather than removing it.",
      ],
    },
    {
      heading: "Excited states from one reference, and where spurious roots come from",
      body: [
        "Every root of the projected problem is a candidate energy. The table lists the six lowest roots for four cases, next to the exact levels. Without noise, the LR list gives the three lowest odd-sector levels exactly (−4.357500, −2.008780 and −1.921209 to six decimals) because the eight vectors Yᵢ|ψ⟩ and Zᵢ|ψ⟩ span the whole odd sector. The H-terms list gives only even-sector levels, because every Hamiltonian term commutes with Π: it is blind to E₁ = −4.3575 however good its ground state is. The 40-operator list fills the whole 16-dimensional space and reproduces the full spectrum.",
      ],
      table: {
        caption: "Six lowest roots for selected operator sets, exact matrices, threshold 10⁻¹⁰. QuantumAtlas simulation, run on 26 December 2026.",
        headers: ["Root", "Exact level", "LR, p₂ = 0", "H-terms, p₂ = 0", "LR + two-qubit, p₂ = 0", "LR + two-qubit, p₂ = 0.01", "H-terms with Π copies, p₂ = 0.01"],
        rows: [
          ["1", "−5.4267", "−5.3071", "−5.4267", "−5.4267", "−5.3995", "−5.4159"],
          ["2", "−4.3575", "−4.3575", "−3.5000", "−4.3575", "−4.7175", "−3.3559"],
          ["3", "−3.5000", "−3.4795", "−1.0972", "−3.5000", "−4.2830", "−3.2605"],
          ["4", "−2.0088", "−2.0088", "0.1318", "−2.0088", "−3.8059", "−2.3570"],
          ["5", "−1.9212", "−1.9212", "0.6001", "−1.9212", "−3.5830", "−1.8426"],
          ["6", "−1.0972", "−1.0764", "1.5000", "−1.0972", "−3.1850", "−1.4132"],
        ],
      },
      after: [
        "With noise the picture changes. At p₂ = 0.01 the 40-operator list returns a second root at −4.7175, 0.36 below the true E₁, and its next four roots are all far too low. These are the mixed-state roots described in the first section: different coefficient vectors pull different parts of the mixture toward the ground state, and each shows up as a separate low root. The 26-operator list keeps its ground root but places its second root near E₂ and misses E₁, because the odd sector enters only through noise.",
        "The practical rule that follows matches what Colless et al. did: label each root by its symmetry where possible, follow roots continuously as a parameter such as bond length changes, and distrust a root that appears only when the operator list grows or the data get noisier. Those authors removed their spurious state either by energy continuity or by enlarging the operator set.",
      ],
    },
    {
      heading: "Shot noise, the overlap matrix and choosing a threshold",
      body: [
        "The simulations so far used exact expectation values. Here each distinct Pauli string is instead estimated from N independent shots, the estimates are assembled into H and S, and the problem is solved with three thresholds. Each setting is repeated 400 times. Treating every string separately overstates the cost compared with grouped measurement; the point is the effect of statistical error, not the shot budget. A threshold of 0 still removes eigenvalues of S that come out zero or negative.",
      ],
      table: {
        caption: "Lowest-root error at p₂ = 0.01 under simulated shot noise, 400 repetitions per row: median, and the share of runs more than 0.01 below E₀. QuantumAtlas simulation, run on 26 December 2026.",
        headers: ["Operator set (exact-data error)", "Shots per string", "Total shots", "ε = 0: median, share below", "ε = 0.01: median, share below", "ε = 0.1: median, share below"],
        rows: [
          ["H-terms with Π copies, K=26 (0.0108)", "10³", "1.19 × 10⁵", "−1.390, 82 %", "−0.076, 66 %", "0.0097, 2 %"],
          ["H-terms with Π copies, K=26 (0.0108)", "10⁴", "1.19 × 10⁶", "−0.182, 55 %", "0.0083, 6 %", "0.0124, 0 %"],
          ["H-terms with Π copies, K=26 (0.0108)", "10⁵", "1.19 × 10⁷", "0.0100, 11 %", "0.0116, 0 %", "0.0129, 0 %"],
          ["H-terms with Π copies, K=26 (0.0108)", "10⁶", "1.19 × 10⁸", "0.0107, 0 %", "0.0119, 0 %", "0.0130, 0 %"],
          ["LR + two-qubit, K=40 (0.0272)", "10³", "2.55 × 10⁵", "−4.143, 100 %", "−1.572, 99 %", "0.0090, 15 %"],
          ["LR + two-qubit, K=40 (0.0272)", "10⁴", "2.55 × 10⁶", "−7.940, 99 %", "−0.484, 81 %", "0.0284, 0 %"],
          ["LR + two-qubit, K=40 (0.0272)", "10⁵", "2.55 × 10⁷", "0.0171, 40 %", "0.0175, 39 %", "0.0300, 0 %"],
          ["LR + two-qubit, K=40 (0.0272)", "10⁶", "2.55 × 10⁸", "0.0268, 0 %", "0.0268, 0 %", "0.0299, 0 %"],
        ],
      },
      after: [
        "The larger list is the more fragile one: at 10⁴ shots per string its median unthresholded result is almost eight energy units below E₀. A threshold of 0.1 tames both lists at every shot count, but it also adds bias: with 10⁶ shots the 26-operator error rises from 0.0107 to 0.0130 and the 40-operator error from 0.0268 to 0.0299. For comparison, the two-operator list {I, Π} is so well conditioned that thresholds up to 0.01 make no difference; its spread at 10³ shots per string is wide (5th to 95th percentile 0.151 to 0.349) but it never collapses.",
        "Epperly, Lin and Nakatsukasa give the theory for the time-evolution version of this problem. Their bound for a well-conditioned ground state reads 0 ≤ Ẽ₀ − E₀ ≤ ΔE ε‖c₀‖² / (1 − 2√ε‖c₀‖), so the bias grows linearly with ε, and with noise of size η and ε chosen as a power of η, the error falls as η^(1/(1+α)) with 0 ≤ α ≤ 1/2; they observe α near 1/4 in practice. Their analysis is for Krylov-type bases, not for the operator lists used here, but the same trade-off is visible in the table.",
        "The listing below is a minimal solver applied to a separate two-qubit illustration, H = Z⊗I + I⊗Z + 0.5 X⊗X with a reference whose ground-state overlap is 0.978, expanded with the seven-operator linear-response list.",
      ],
      code: {
        caption: "Minimal QSE solver with canonical orthogonalisation. Run on 26 December 2026 with Python 3.13, NumPy 2.5.3.",
        lines: [
          "import numpy as np",
          "I, X, Z = np.eye(2), np.array([[0, 1], [1, 0]]), np.diag([1, -1])",
          "Y = np.array([[0, -1j], [1j, 0]])",
          "H = np.kron(Z, I) + np.kron(I, Z) + 0.5 * np.kron(X, X)   # illustrative 2-qubit H",
          "ops = [np.eye(4)] + [np.kron(P, I) for P in (X, Y, Z)] + [np.kron(I, P) for P in (X, Y, Z)]",
          "def qse(rho, ops, eps):",
          "    S = np.array([[np.trace(rho @ A.conj().T @ B) for B in ops] for A in ops])",
          "    Hm = np.array([[np.trace(rho @ A.conj().T @ H @ B) for B in ops] for A in ops])",
          "    s, V = np.linalg.eigh(S)",
          "    T = V[:, s > eps] / np.sqrt(s[s > eps])         # canonical orthogonalisation",
          "    return np.linalg.eigvalsh(T.conj().T @ Hm @ T), s",
          "psi = np.array([np.cos(1.3), 0, 0, -np.sin(1.3)])      # an imperfect reference",
          "for p in (0.0, 0.1):                                   # global depolarising weight",
          "    rho = (1 - p) * np.outer(psi, psi) + p * np.eye(4) / 4",
          "    E, s = qse(rho, ops, 1e-10)",
          "    print(f'p={p}: <H>={np.trace(rho @ H).real:+.4f}  QSE={np.round(E, 4)}')",
          "    print('   S eigenvalues:', np.round(s, 4))",
          "print('exact:', np.round(np.linalg.eigvalsh(H), 4))",
          "# p=0.0: <H>=-1.9715  QSE=[-2.0616 -0.5     0.5     2.0616]",
          "#    S eigenvalues: [-0.      0.      0.      0.1891  2.      2.      2.8109]",
          "# p=0.1: <H>=-1.7744  QSE=[-1.9962 -1.0265 -0.5052 -0.4    -0.      0.5524  1.8118]",
          "#    S eigenvalues: [0.1    0.1    0.1    0.2702 1.9    1.9    2.6298]",
          "# exact: [-2.0616 -0.5     0.5     2.0616]",
        ],
      },
      after: [
        "For the pure reference, seven vectors in a four-dimensional space leave three zero eigenvalues in S; after thresholding, the four roots equal the exact spectrum, the same overfilling that helped the two-qubit hardware run. With 10 % global depolarisation S becomes (1 − p) times the pure-state matrix plus p times the identity, so every eigenvalue is at least 0.1 and nothing is discarded. The lowest root improves from an error of 0.2872 to 0.0654, but seven roots now come back for a four-level system, and the extra ones are spurious.",
      ],
    },
    {
      heading: "Counting the measurements: Pauli strings and settings against size",
      body: [
        "Each matrix element is a sum of Pauli expectation values: Oᵢ†Oⱼ is one string up to a phase, and Oᵢ† H Oⱼ is a sum of T strings for a Hamiltonian with T terms. Many products coincide, so the number of distinct strings is well below the K²(T + 1) upper bound, but it still grows quickly. The table counts them for the example chain, extended to n spins with 4n − 3 terms, and groups them greedily into qubit-wise commuting settings, each measurable with one choice of single-qubit bases. Greedy grouping is a heuristic; better groupings or other schemes would lower the settings column.",
      ],
      table: {
        caption: "Distinct Pauli strings and greedy measurement settings needed for H and S. QuantumAtlas count, run on 26 December 2026.",
        headers: ["Spins n", "Operator set", "K", "Independent entries of H and S", "Distinct Pauli strings", "Greedy settings"],
        rows: [
          ["4", "{I} (plain energy)", "1", "2", "13", "3"],
          ["4", "{I, Π}", "2", "6", "25", "7"],
          ["4", "LR", "13", "182", "231", "57"],
          ["4", "H-terms", "14", "210", "119", "41"],
          ["4", "H-terms with Π copies", "26", "702", "119", "41"],
          ["4", "LR + two-qubit", "40", "1,640", "255", "81"],
          ["6", "LR / H-terms", "19 / 22", "380 / 506", "1,318 / 743", "120 / 120"],
          ["8", "LR / H-terms", "25 / 30", "650 / 930", "4,073 / 2,391", "193 / 204"],
          ["10", "LR / H-terms", "31 / 38", "992 / 1,482", "9,296 / 5,575", "280 / 284"],
          ["12", "LR / H-terms", "37 / 46", "1,406 / 2,162", "17,787 / 10,807", "359 / 362"],
        ],
      },
      after: [
        "At four qubits the 40-operator list already needs 255 of the 255 non-identity strings, so it is full state tomography in disguise. From four to twelve spins the LR string count grows by a factor of 77 while the qubit count triples. For molecules the corresponding cost sits in reduced density matrices: Takeshita and co-authors note that an expansion with k-fold excitations needs the (2 + k)-body matrix, measured at a cost that scales as N_A^(2(2+k)) in the number of active orbitals, so N_A⁸ for the 4-body matrix, and they discuss restricted and cumulant approximations that cut this to N_A⁴ at the price of an approximation error.",
      ],
    },
    {
      heading: "From linear response to virtual orbitals, stabilizers, equations of motion and powers of ρ",
      body: [
        "The original paper set out a ladder: single fermionic excitations (linear response), then pairs, up to all N-electron excitations, where the classical diagonalisation becomes exact but exponentially large. It also described approximations that avoid measuring the 3- and 4-body matrices by reusing the 2-body data, and reported that one of them, the zero-commutator approximation, was very accurate in its tests while the cruder zero approximation sometimes gave energies below the true ground state. Later variants changed which operators form the basis.",
      ],
      table: {
        caption: "Main variants, with the claims as reported by their authors.",
        headers: ["Variant", "Basis", "What it adds", "Reported result or cost", "Source"],
        rows: [
          ["Linear-response QSE (2016)", "Single excitations or single-qubit Paulis on |ψ⟩", "Excited states and noise reduction from one state", "Polynomial number of extra measurements for 3- and 4-body matrices", "McClean, Schwartz, Carter, de Jong"],
          ["Virtual QSE (2019, published 2020)", "Excitations into orbitals outside the active space", "Basis-set error recovered classically", "4 qubits matched 20-qubit accuracy for H₂, error about 10⁻⁵ hartree", "Takeshita et al."],
          ["Stabilizer and symmetry QSE (2019, published 2020)", "Elements of a stabilizer group or symmetry group", "Code-space projection without syndrome qubits", "Pseudo-threshold near p = 0.50 for the five-qubit code; up to 3 times lower infidelity for 4-qubit H₂", "McClean, Jiang, Rubin, Babbush, Neven"],
          ["Quantum equation of motion (2019, published 2020)", "Excitation and de-excitation operators in commutators", "Size-intensive excitation energies", "Measurement cost O(N⁴) in Hamiltonian terms; ill-conditioning near degeneracy", "Ollitrault et al."],
          ["Generalised QSE (2021, published 2022)", "Powers ρᵏ of the noisy state, or copies at boosted noise levels", "Unites QSE with virtual distillation; handles coherent errors", "Shot bound 16γ²D⁴‖S₀⁻¹‖²/ε²; eigenvalue cutoff 10⁻⁸ in simulations", "Yoshioka et al."],
        ],
      },
      after: [
        "The stabilizer version rests on a simple fact: for a stabilizer M, the projector (I + M)/2 lies in the span of {I, M}, so an expansion over stabilizer products can reproduce projection onto the code space after the fact. McClean and co-authors measure the needed strings qubit by qubit and report that, for stabilizer checks, the number of matrix elements grows linearly rather than quadratically in the number of checks. The {I, Π} column of the noise table is the smallest example of the same idea.",
        "The generalised expansion of Yoshioka and co-authors takes the trial state to be P†AP with P a combination of basis operators that may be non-Hermitian, such as powers of ρ. In their simulations of an eight-qubit transverse-field Ising chain, the raw and conventional-QSE errors grew linearly with the expected number of errors per circuit, while virtual distillation and the generalised method grew quadratically in the noisy regime. Ollitrault and co-authors, in turn, argue that including the identity makes QSE solve for absolute energies, so it is not size-intensive, whereas qEOM solves for energy differences.",
      ],
    },
    {
      heading: "Hardware runs and what each showed",
      body: [
        "Of the hardware runs found for this page, one applies QSE in its original form; the others use close relatives. All numbers below are the authors’ reported values.",
      ],
      table: {
        caption: "Hardware demonstrations of QSE and closely related subspace expansions.",
        headers: ["Year", "Team", "Device and qubits", "System and expansion", "Reported outcome"],
        rows: [
          ["2018 (arXiv 2017)", "Colless, Ramasesh, Dahlen, Blok, Kimchi-Schwartz, McClean, Carter, de Jong, Siddiqi", "Two transmons (3.788 GHz fixed, 4.111 GHz tunable) in a 3D cavity", "H₂, STO-3G, 45 bond lengths; identity plus six single-qubit Paulis", "Ground and highest excited state within 1.6 × 10⁻³ hartree over a wide range; ground-state error more than ten times below bare VQE at most distances"],
          ["2020 (arXiv 2019)", "Ollitrault, Kandala, Chen, Barkoutsos, Mezzacapo, Pistoia, Sheldon, Woerner, Gambetta, Tavernelli", "IBM Q Poughkeepsie, 4 of 20 qubits", "LiH in a reduced space; qEOM with a 6-CNOT circuit", "Zero-noise extrapolation improved the precision of ground and excitation energies by about an order of magnitude"],
          ["2024 (arXiv)", "Getelina, Sharma, Iadecola, Orth, Yao", "ibmq_quito, 5 qubits", "5-site mixed-field Ising; Pauli-string Krylov-type expansion, 142 circuits, 822 strings", "Error 2.9(6) × 10⁻³ by their per-site measure, against 0.13(2) for the bare ansatz"],
          ["2024 (arXiv)", "Getelina, Sharma, Iadecola, Orth, Yao", "ibmq_guadalupe, 16 qubits", "16-site mixed-field Ising; 83 groups, 14,672 strings", "Error 0.21(4) raw and 0.05(4) with zero-noise extrapolation, against 0.53(1) for the bare ansatz"],
        ],
      },
      after: [
        "What these runs show: on small devices, post-processing extra measurements of one prepared state can reduce incoherent error substantially and yield excited states without new circuits. Colless and co-authors read their result as support for the earlier conjecture that the expansion mitigates decoherence. What they do not show: none of the systems is beyond exact classical diagonalisation, and Getelina and co-authors report that their 16-qubit result stays well above the error the same expansion reaches on an exact state, which they attribute to the larger number of entangling gates (32 against 8 in the 5-qubit run). The Colless supplement also records accuracy lost after a data-collection restart, a reminder that drift during long measurement campaigns is part of the cost.",
      ],
    },
    {
      heading: "Open questions and how to read a subspace-expansion claim",
      body: [
        "The 2023 review by Motta, Kirby, Liepuoniute, Sung, Cohn, Mezzacapo, Klymko, Nguyen, Yoshioka and Rice treats QSE as a family defined by its choice of basis, and points to two advantages, no nonlinear optimisation and all circuits submitted at once, and to the need for reduced density matrices beyond two bodies as a significant bottleneck. Several questions remain open: how to choose operators for a system whose symmetries are not known in advance, how the shots needed scale for large references whose overlap matrices are ill-conditioned, and whether thresholding bounds like those of Epperly and co-authors can be extended to fixed operator bases and to excited states, which those authors list as open.",
      ],
      bullets: [
        "Ask which operators were used and how many distinct Pauli strings that implied; a long list can amount to tomography.",
        "Ask whether the reported energy came from exact simulation, sampled simulation or hardware, and how many shots per string were used.",
        "Look for the threshold and whether the result is stable as it changes; an energy below the exact ground state signals an unthresholded or under-sampled solve.",
        "Check excited states against symmetry labels and continuity, since mixed-state roots can appear below true levels.",
        "Compare with a classical solver on the same system: at the sizes run so far, exact diagonalisation is cheap.",
        "Separate the VQE error from the noise error: the expansion can fix one, the other or neither, depending on the operator list.",
      ],
    },
  ],
  refs: [
    { title: "Hybrid Quantum-Classical Hierarchy for Mitigation of Decoherence and Determination of Excited States", url: "https://arxiv.org/pdf/1603.05681", publisher: "arXiv 1603.05681 (McClean, Schwartz, Carter, de Jong); Physical Review A 95, 042308, DOI 10.1103/PhysRevA.95.042308", note: "Opened 26 December 2026. Full text: the linear-response hierarchy from single fermionic excitations up to the full N-electron space, the generalised eigenvalue problem H C = S C E, symmetry enforcement in the subspace, the 4-qubit H₂ tests under dephasing, amplitude-and-phase damping and depolarising channels, the zero-commutator and zero approximations, the polynomial measurement cost for 3- and 4-body matrices, and the qubit version with Pauli products in the supplement." },
    { title: "Robust determination of molecular spectra on a quantum processor", url: "https://arxiv.org/pdf/1707.06408", publisher: "arXiv 1707.06408 (Colless, Ramasesh, Dahlen, Blok, McClean, Carter, de Jong, Siddiqi)", note: "Opened 26 December 2026. Full text: two transmons at 3.788 and 4.111 GHz, H₂ in STO-3G at 45 bond lengths, bSWAP ansatz with six parameters, the identity plus single-qubit Pauli expansion, 1.6 × 10⁻³ hartree target, ground-state improvement of more than an order of magnitude over bare VQE at most distances, the spurious state at intermediate separations, and the supplementary note on accuracy lost after a restart and restored by adding an XX operator." },
    { title: "Computation of Molecular Spectra on a Quantum Processor with an Error-Resilient Algorithm", url: "https://link.aps.org/doi/10.1103/PhysRevX.8.011021", publisher: "Physical Review X 8, 011021 (American Physical Society)", note: "Opened 26 December 2026. Journal page: published title, full author list including M. E. Kimchi-Schwartz, publication date 12 February 2018, and the abstract’s statements on two superconducting qubits, ground and excited states without auxiliary qubits, and reduced incoherent errors." },
    { title: "Decoding quantum errors with subspace expansions", url: "https://arxiv.org/pdf/1903.05786", publisher: "arXiv 1903.05786 (McClean, Jiang, Rubin, Babbush, Neven); Nature Communications 11, 636 (2020)", note: "Opened 26 December 2026. Full text: stabilizer projectors (I + M)/2 used as expansion operators, qubit-wise measurement without syndrome qubits, the five-qubit-code pseudo-threshold near p = 0.50, up to 3 times lower infidelity for 4-qubit H₂ at 1.50 Å, linear growth of matrix elements with the number of checks, and the authors’ statement that this is a near-term tool rather than fault tolerance. Journal details from the Google Research publication page." },
    { title: "Increasing the representation accuracy of quantum simulations of chemistry without extra quantum resources", url: "https://arxiv.org/pdf/1902.10679", publisher: "arXiv 1902.10679 (Takeshita, Rubin, Jiang, Lee, Babbush, McClean); Physical Review X 10, 011004 (2020)", note: "Opened 26 December 2026. Full text: virtual quantum subspace expansion into orbitals outside the active space, H₂ with 4 qubits reaching the accuracy of a 20-qubit representation with error about 10⁻⁵ hartree in cc-pVDZ, the (2 + k)-body density matrix requirement scaling as N_A^(2(2+k)), and the cumulant approximation reducing this to N_A⁴. Journal details from the Google Research publication page." },
    { title: "Generalized quantum subspace expansion", url: "https://www.arxiv.org/pdf/2107.02611", publisher: "arXiv 2107.02611 (Yoshioka, Hakoshima, Matsuzaki, Tokunaga, Suzuki, Endo); Physical Review Letters 129, 020502 (2022)", note: "Opened 26 December 2026. Full text: the P†AP construction with possibly non-Hermitian bases, power and fault subspaces, the link to virtual distillation, the eight-qubit transverse-field Ising simulations, linear versus quadratic error scaling, the shot bound 16γ²D⁴‖S₀⁻¹‖²/ε², and the 10⁻⁸ eigenvalue cutoff. Journal reference from the arXiv abstract page." },
    { title: "Quantum equation of motion for computing molecular excitation energies on a noisy quantum processor", url: "https://arxiv.org/pdf/1910.12890", publisher: "arXiv 1910.12890 (Ollitrault, Kandala, Chen, Barkoutsos, Mezzacapo, Pistoia, Sheldon, Woerner, Gambetta, Tavernelli); Physical Review Research 2, 043140 (2020)", note: "Opened 26 December 2026. Full text: the qEOM secular equation with commutator matrices, its differences from QSE (de-excitations, size-intensivity, robustness in H₂ simulations), the IBM Q Poughkeepsie run on 4 of 20 qubits for LiH with a 6-CNOT circuit, zero-noise extrapolation with stretch factors 1, 1.25 and 1.5, and ill-conditioning near degeneracy. Journal reference from the arXiv abstract page." },
    { title: "A theory of quantum subspace diagonalization", url: "https://arxiv.org/pdf/2110.07492.pdf", publisher: "arXiv 2110.07492 (Epperly, Lin, Nakatsukasa); SIAM Journal on Matrix Analysis and Applications (2022)", note: "Opened 26 December 2026. Full text: thresholding as Löwdin canonical orthogonalisation, the counterexamples for general matrix pairs, the bound 0 ≤ Ẽ₀ − E₀ ≤ ΔE ε‖c₀‖²/(1 − 2√ε‖c₀‖), the noise rate η^(1/(1+α)) with α between 0 and 1/2 and about 1/4 observed, and the open problems on excited states." },
    { title: "Quantum subspace expansion in the presence of hardware noise", url: "https://arxiv.org/pdf/2404.09132", publisher: "arXiv 2404.09132 (Getelina, Sharma, Iadecola, Orth, Yao)", note: "Opened 26 December 2026. Full text: the paired iterative quantum-assisted eigensolver, runs on ibmq_quito (5 qubits, 142 circuits, 822 Pauli strings, error 2.9(6) × 10⁻³) and ibmq_guadalupe (16 qubits, 83 groups, 14,672 strings, error 0.21(4) raw and 0.05(4) with zero-noise extrapolation), the bare-ansatz errors, the 10⁻⁶ overlap threshold and the 32 versus 8 entangling-gate comparison. No journal reference shown." },
    { title: "Subspace methods for electronic structure simulations on quantum computers", url: "https://arxiv.org/pdf/2312.00178", publisher: "arXiv 2312.00178 (Motta, Kirby, Liepuoniute, Sung, Cohn, Mezzacapo, Klymko, Nguyen, Yoshioka, Rice), review", note: "Opened 26 December 2026. Full text up to its hardware section: QSE defined as a family by basis choice, no nonlinear optimisation and single submission of all circuits, higher-than-2-body density matrices as a bottleneck, qEOM and self-consistent qEOM, generalised QSE listed under error mitigation, and thresholding for ill-conditioned subspace methods. Submission date 30 November 2023 from the arXiv abstract page." },
  ],
};
