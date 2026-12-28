import type { DeepProfile } from "../deepTypes";

export const hadamardTest: DeepProfile = {
  checkedOn: "December 28, 2026",
  sections: [
    {
      heading: "The output formula, derived once for pure and mixed inputs",
      body: [
        "Write the joint state with the ancilla first. After the first Hadamard and the controlled-U the state is (|0⟩|ψ⟩ + |1⟩U|ψ⟩)/√2. The second Hadamard sends |0⟩ to (|0⟩ + |1⟩)/√2 and |1⟩ to (|0⟩ − |1⟩)/√2, so the part of the state with the ancilla in |0⟩ is (|ψ⟩ + U|ψ⟩)/2 and the part with the ancilla in |1⟩ is (|ψ⟩ − U|ψ⟩)/2. The probability of outcome 0 is the squared length of the first part: ¼(⟨ψ|ψ⟩ + ⟨ψ|U|ψ⟩ + ⟨ψ|U†|ψ⟩ + ⟨ψ|U†U|ψ⟩) = ½(1 + Re⟨ψ|U|ψ⟩). Outcome 1 has probability ½(1 − Re⟨ψ|U|ψ⟩), so the ±1 variable has mean exactly Re⟨ψ|U|ψ⟩.",
        "With S† = diag(1, −i) on the ancilla, the |1⟩ branch carries an extra factor −i, so U is effectively replaced by −iU and the same algebra gives P(0) = ½(1 + Re(−i z)) = ½(1 + Im z). Kitaev’s 1995 paper replaces U with iU instead, which turns cos 2πφ into −sin 2πφ; the sign convention depends on S versus S†, so check it on a known case before trusting a hardware run.",
        "For a mixed input ρ, linearity gives P(0) = ½(1 + Re Tr(Uρ)). Two special inputs make this useful. If ρ is the maximally mixed state on n qubits, the ancilla bias is Re Tr(U)/2ⁿ, the normalised trace that Knill and Laflamme’s one-clean-qubit model estimates; the dqc1-trace-estimation page treats that model. If |ψ⟩ is an eigenstate with U|ψ⟩ = e^(iθ)|ψ⟩, the formula reduces to the interferometer result of Cleve, Ekert, Macchiavello and Mosca, P(0) = cos²(θ/2) = ½(1 + cos θ), and the system is left unchanged.",
        "Two further cases catch common mistakes. For U = SWAP and the product input |a⟩|b⟩, ⟨ab|SWAP|ab⟩ = |⟨a|b⟩|², which is the swap test. With |a⟩ = |0⟩ and |b⟩ = cos(π/8)|0⟩ + e^(iπ/4) sin(π/8)|1⟩, this page’s NumPy run gives |⟨a|b⟩|² = 0.8536, P(0) = 0.9268 for the real-part circuit and exactly 0.5 for the imaginary-part circuit, because SWAP is Hermitian and its expectation value is always real. The relative phase e^(iπ/4) inside |b⟩ never reaches the ancilla. And for the two-qubit singlet |S⟩ = (|01⟩ − |10⟩)/√2, which is an eigenstate of the worked-example U with eigenvalue e^(0.8i), the two circuits give P(0) = (1 + cos 0.8)/2 = 0.8484 and (1 + sin 0.8)/2 = 0.8587.",
      ],
      table: {
        caption: "What each source opened for this page states about the circuit (checked 28 December 2026).",
        headers: ["Source", "Year", "Circuit as stated", "What it estimates"],
        rows: [
          ["Kitaev, “Quantum measurements and the Abelian stabilizer problem”", "1995 (arXiv)", "Ξ(U) = S Λ(U) S on a control bit, S a Hadamard-type gate", "P(0) = ½(1 + cos 2πφ) on an eigenvector; iU instead of U gives the sine"],
          ["Cleve, Ekert, Macchiavello, Mosca, “Quantum algorithms revisited”", "1997 (arXiv), 1998 (Proc. R. Soc. A)", "H, controlled-U, H on |0⟩|u⟩", "cos²(φ/2) and sin²(φ/2) for outcomes 0 and 1; called the kernel of quantum algorithms"],
          ["Knill and Laflamme, “On the power of one bit of quantum information”", "1998", "One pure qubit, the rest maximally mixed, read ⟨σz⟩", "Physics simulations with no known efficient classical method, in a model weaker than full quantum computing"],
          ["Aharonov, Jones, Landau, Jones polynomial algorithm", "2005 (arXiv), revised 2006", "Section 2.2 “The Hadamard Test”: (|0⟩ + |1⟩)/√2 ⊗ |α⟩, controlled Q, H, output ±1", "Re⟨α|Q|α⟩; start from (|0⟩ − i|1⟩)/√2 for the imaginary part"],
          ["Knill, Ortiz, Somma", "2006 (arXiv), 2007 (Phys. Rev. A)", "One ancilla in |+⟩ conditioning U, measure σx and σy", "tr(Uρ) with 1/√N precision; their amplitude-estimation version reaches order 1/p resources"],
        ],
      },
    },
    {
      heading: "The Trotter-step example traced amplitude by amplitude",
      body: [
        "The worked example in the main text uses U = exp(−i 0.8 Z⊗Z) exp(−i 0.8 (X⊗I + I⊗X)) on two system qubits starting in |00⟩, with the ancilla written first. The phase-kickback lesson and the ancilla-qubit dictionary entry use single-qubit cases such as U = Z on |0⟩, where every probability is 0, ½ or 1. This example was chosen because z = ⟨00|U|00⟩ has both a real and an imaginary part of similar size, a magnitude well below 1, and a closed form, cos²(0.8) e^(−0.8i), that can be checked by hand.",
        "The closed form comes from the structure of U. The transverse-field factor is a product of one-qubit rotations, so it sends |00⟩ to (0.6967|0⟩ − 0.7174i|1⟩) ⊗ (0.6967|0⟩ − 0.7174i|1⟩), with |00⟩ amplitude cos²(0.8) = 0.4854. The ZZ factor is diagonal and multiplies |00⟩ by e^(−0.8i). The other three amplitudes of U|00⟩ are 0.3585 − 0.3482i, 0.3585 − 0.3482i and −0.3585 + 0.3692i, with probabilities 0.2498, 0.2498 and 0.2648, alongside 0.2356 for |00⟩.",
        "The table follows the eight amplitudes of the three-qubit state through the real-part circuit. The probability of ancilla outcome 0 is the total squared magnitude of the first block after the last Hadamard: |0.6691 − 0.1741i|² + 2|0.1793 − 0.1741i|² + |−0.1793 + 0.1846i|² = 0.4780 + 0.1249 + 0.0662 = 0.6691, matching (1 + Re z)/2.",
      ],
      table: {
        caption: "State after each step of the real-part Hadamard test, amplitudes rounded to 4 decimals. Ancilla-0 block lists |0,00⟩, |0,01⟩, |0,10⟩, |0,11⟩; ancilla-1 block lists the same with the ancilla in |1⟩. QuantumAtlas NumPy 2.5.3 calculation, 28 December 2026.",
        headers: ["After step", "Ancilla-0 block", "Ancilla-1 block", "P(ancilla = 0)"],
        rows: [
          ["Start", "1, 0, 0, 0", "0, 0, 0, 0", "1"],
          ["Hadamard on ancilla", "0.7071, 0, 0, 0", "0.7071, 0, 0, 0", "0.5"],
          ["Controlled-U", "0.7071, 0, 0, 0", "0.2391 − 0.2462i, 0.2535 − 0.2462i, 0.2535 − 0.2462i, −0.2535 + 0.2610i", "0.5"],
          ["Second Hadamard", "0.6691 − 0.1741i, 0.1793 − 0.1741i, 0.1793 − 0.1741i, −0.1793 + 0.1846i", "0.3309 + 0.1741i, −0.1793 + 0.1741i, −0.1793 + 0.1741i, 0.1793 − 0.1846i", "0.6691"],
        ],
      },
      code: {
        caption: "The example in NumPy: exact P(0) for both circuits and one sampled estimate from 5,000 shots each. Run on 28 December 2026 with Python 3.13, NumPy 2.5.3 (SciPy 1.18.1 for expm).",
        lines: [
          "t = 0.8",
          "U = expm(-1j*t*np.kron(Z, Z)) @ expm(-1j*t*(np.kron(X, I2) + np.kron(I2, X)))",
          "psi = np.array([1, 0, 0, 0], dtype=complex)            # |00>",
          "CU = np.block([[np.eye(4), np.zeros((4, 4))], [np.zeros((4, 4)), U]])",
          "def p0(imag):",
          "    s = np.kron(H @ np.array([1, 0]), psi)               # ancilla first",
          "    s = CU @ s",
          "    if imag:",
          "        s = np.kron(Sdg, np.eye(4)) @ s",
          "    s = np.kron(H, np.eye(4)) @ s",
          "    return np.sum(np.abs(s[:4])**2)",
          "rng = np.random.default_rng(28)",
          "for imag in (False, True):",
          "    p = p0(imag); k = rng.binomial(5000, p)",
          "    print(f'imag={imag}: P(0)={p:.4f}  exact={2*p-1:+.4f}  5000 shots={2*k/5000-1:+.4f}')",
          "# imag=False: P(0)=0.6691  exact=+0.3382  5000 shots=+0.3584",
          "# imag=True: P(0)=0.3259  exact=-0.3482  5000 shots=-0.3556",
        ],
      },
      after: [
        "The listing omits the import and matrix-definition lines (X, Z, the identity I2, the Hadamard H and Sdg = diag(1, −i)). The 5,000-shot real-part estimate, +0.3584, sits 1.5 standard errors (0.0133 each) above the exact +0.3382.",
      ],
    },
    {
      heading: "Shot noise from 100 to 100,000 runs, and the cost of each digit",
      body: [
        "Each run of the real-part circuit returns +1 with probability 0.6691 and −1 otherwise, a variable with mean 0.3382 and variance 1 − 0.3382² = 0.8856. The sample mean of N runs therefore has standard deviation √(0.8856/N). This page drew 4,000 simulated experiments at each N (NumPy binomial sampling, seed 20261228) for both circuits and computed the root-mean-square error of Re z, Im z, |z| and arg z.",
        "For small errors the angle error is about (sin²φ Var(Re) + cos²φ Var(Im))^½ / |z|, which for this example is 0.1935 radians at N = 100 and falls as 1/√N. The 1/|z| factor makes small overlaps expensive: ten times smaller |z| means ten times worse angles.",
      ],
      table: {
        caption: "Root-mean-square error over 4,000 simulated experiments per row, with the prediction from the binomial variance in brackets. N shots per circuit (real and imaginary each). QuantumAtlas simulation, 28 December 2026.",
        headers: ["N per circuit", "Re z error", "Im z error", "|z| error", "arg z error (radians)"],
        rows: [
          ["100", "0.0955 (0.0941)", "0.0928 (0.0937)", "0.0926", "0.2015 (0.1935)"],
          ["1,000", "0.0299 (0.0298)", "0.0297 (0.0296)", "0.0298", "0.0617 (0.0612)"],
          ["10,000", "0.0094 (0.0094)", "0.0093 (0.0094)", "0.0093", "0.0196 (0.0194)"],
          ["100,000", "0.0030 (0.0030)", "0.0029 (0.0030)", "0.0030", "0.0061 (0.0061)"],
        ],
      },
      after: [
        "For a 95% interval of half-width ε on Re z, the normal approximation needs 3.84 × 0.8856/ε² runs, the worst case 3.84/ε², and Hoeffding’s inequality, which assumes only the range [−1, 1], 2 ln(2/0.05)/ε² = 7.38/ε²; the last section tabulates these. Each digit costs a factor of 100, and the imaginary part doubles the total.",
        "The total variance of the complex estimate is (1 − (Re z)²) + (1 − (Im z)²) = 2 − |z|² = 1.7644 per pair of runs here.",
      ],
    },
    {
      heading: "What the controlled-U costs, gate by gate",
      body: [
        "The Hadamard test assumes that every gate of U can be made conditional on the ancilla. For Pauli gates this costs one CNOT-equivalent gate each, but anything else costs more, and the overhead compounds over a deep U. The table compares the CNOT count of each gate with that of its controlled version, from a Qiskit 2.6.3 transpile to the basis {CNOT, U} at optimisation level 3 with a fixed seed, run for this page. Other compilers, native gate sets and routing give different numbers.",
        "Two rows deserve comment. The generic route, which wraps a gate with Qiskit’s control() method, produced 14 CNOTs for a controlled RZZ(1.6), while the hand-built version, CNOT, controlled-RZ, CNOT, needs only 4; the hand-built circuit was checked to equal the generic one as an operator. And a lone SWAP transpiled at level 3 shows 0 CNOTs because the transpiler absorbs it into a relabelling of qubits; at levels 0 and 1 it costs the usual 3. A controlled SWAP (Fredkin) cannot be relabelled away and costs 7 at level 3 and 8 at level 1.",
      ],
      table: {
        caption: "CNOT counts of each gate and of its singly controlled version. QuantumAtlas Qiskit 2.6.3 transpiles (basis CNOT and single-qubit U, optimisation level 3, seed 1, all-to-all connectivity), 28 December 2026.",
        headers: ["Gate in U", "CNOTs alone", "CNOTs when controlled", "Note"],
        rows: [
          ["X, Y, Z or H", "0", "1", "Controlled Pauli and controlled-H are native two-qubit gates up to single-qubit corrections"],
          ["S, T, RZ(0.7), P(0.7)", "0", "2", "Controlled phase-type rotations"],
          ["RX(1.6)", "0", "2", "Same as RZ after a basis change"],
          ["RZZ(1.6)", "2", "4 hand-built; 14 generic", "Hand-built: CNOT, controlled-RZ, CNOT"],
          ["CNOT", "1", "6", "Becomes a Toffoli gate"],
          ["SWAP", "3 (0 at level 3 after relabelling)", "7", "Becomes a Fredkin gate; 8 at optimisation level 1"],
          ["Worked-example Trotter step", "2", "8 hand-built; 18 generic", "Two controlled RX plus one controlled RZZ"],
        ],
      },
      after: [
        "Scaled up, ten Trotter steps of the example cost 20 CNOTs uncontrolled and 80 controlled, before routing. On a line or heavy-hex lattice the one ancilla must reach every qubit U touches, unless its state is spread over several qubits; Huggins and co-workers describe that trade for controlled swaps: depth 2Nτ for N gates in series against 2τ with N ancillas in a cat state prepared in depth ⌈log₂N⌉.",
        "Global phase is the other compilation trap. A transpiler may freely drop the global phase of U when U runs alone, but the controlled version turns that phase into a relative phase. In the worked example, multiplying U by e^(0.3i) changes P(0) from 0.6691 to 0.7130. The Qiskit circuit used here was checked to equal the NumPy matrix exactly, global phase included, before its controlled version was built.",
      ],
    },
    {
      heading: "Gradients from the imaginary-part circuit, and when the ancilla is unnecessary",
      body: [
        "Variational algorithms need derivatives of an energy E(θ) = ⟨φ(θ)|H|φ(θ)⟩. For a gate e^(−iθP/2) with P a Pauli string, differentiating gives dE/dθ = (i/2)⟨[P, H]⟩ = −Im⟨φ|P H|φ⟩, evaluated after the gate. Writing H as a sum of Pauli terms Tₖ turns the gradient into a sum of imaginary parts of ⟨φ|P Tₖ|φ⟩, each a Hadamard test with the Pauli product P Tₖ as U. Schuld and co-workers (2019) compare this kind of ancilla scheme with the parameter-shift rule, which needs two runs of the original circuit with shifted parameter and no controlled gates.",
        "A concrete case computed for this page: two qubits start in RY(0.5) ⊗ RY(−0.3)|00⟩, then e^(−iθ X⊗Y/2) with θ = 0.6 is applied, and H = Z⊗Z + X⊗I + I⊗X. The energy is 1.3325. Only one of the three terms contributes to the gradient; the table gives each Hadamard-test value. The gradient is 0.5449 by the Hadamard-test sum, by the parameter-shift rule and by a central finite difference with step 10⁻⁶, all agreeing to at least 9 digits.",
      ],
      table: {
        caption: "Gradient of E at θ = 0.6 term by term. P = X⊗Y, and the imaginary-part Hadamard test on U = P Tₖ reads 0 with probability (1 + Im⟨P Tₖ⟩)/2. QuantumAtlas NumPy calculation, 28 December 2026.",
        headers: ["Term Tₖ", "P Tₖ as a Pauli product", "⟨φ|P Tₖ|φ⟩", "Imaginary-test P(0)", "Contribution −Im⟨P Tₖ⟩"],
        rows: [
          ["Z⊗Z", "Y⊗X", "0", "0.5", "0"],
          ["X⊗I", "I⊗Y", "0", "0.5", "0"],
          ["I⊗X", "−i X⊗Z", "−0.5449i", "0.2276", "0.5449"],
          ["Sum", "", "", "", "0.5449 (parameter shift 0.5449)"],
        ],
      },
      after: [
        "The third row shows why the ancilla is often unnecessary here. Because P(I⊗X) = −i X⊗Z, the quantity −Im⟨P(I⊗X)⟩ equals ⟨X⊗Z⟩, an ordinary expectation value that can be measured by rotating both qubits and reading them directly; this page’s calculation gives ⟨X⊗Z⟩ = 0.5449. Mitarai and Fujii (2019) generalise this observation. Their Result 1 replaces the Hadamard test by direct measurements whenever U is a sum of polynomially many Pauli products, and their Result 3 handles nested quantities such as gradients, metric tensors, Hessians and out-of-time-order correlators. They note that this cost scales as order 1/ε² rather than the order 1/ε of coherent methods, and that the number of direct measurements grows exponentially with the number of controlled gates replaced.",
        "The two zero rows have a simple cause: the state is real, because RY rotations and e^(−iθX⊗Y/2) have real matrices, so any Pauli product with an odd number of Y factors has zero expectation. A hardware run that returns noticeably non-zero values for those rows is reporting calibration error, not physics.",
      ],
    },
    {
      heading: "Removing the control: reference states with a known phase",
      body: [
        "If the system has a reference state |r⟩, orthogonal to |ψ⟩, that U maps to e^(iα)|r⟩ with α known, the ancilla can be replaced by the system itself. Prepare (|ψ⟩ + e^(iβ)|r⟩)/√2, apply plain U, apply the inverse of the preparation of (|ψ⟩ + |r⟩)/√2, and record the probability of returning to the starting basis state. That probability is ¼|z + e^(i(α + β))|² = ¼(1 + |z|² + 2 Re(z e^(−i(α + β)))), so the difference between the settings β = −α and β = −α + π gives Re z, and between β = −α + π/2 and −α + 3π/2 gives Im z.",
        "The worked example has such a reference: the singlet |S⟩ = (|01⟩ − |10⟩)/√2. Z⊗Z gives −1 on it and X⊗I + I⊗X gives 0, so U|S⟩ = e^(0.8i)|S⟩, and |S⟩ is orthogonal to |00⟩. The table gives the four probabilities computed exactly and sampled with Qiskit Aer 0.18.4 at 20,000 shots each; the preparations were built with Qiskit’s StatePreparation and its inverse. No ancilla and no controlled gate is used. With the shots split evenly between the two settings, the variance of the real-part estimate is 0.740/N for N total shots, against 0.886/N for the standard Hadamard test on the same z.",
      ],
      table: {
        caption: "Control-free estimate of z = ⟨00|U|00⟩ with the singlet as reference (α = 0.8). QuantumAtlas NumPy and Qiskit Aer 0.18.4 runs, seed 28, 28 December 2026.",
        headers: ["Setting β", "Formula for P(return)", "Exact", "Aer, 20,000 shots"],
        rows: [
          ["−0.8", "(1 + |z|² + 2 Re z)/4", "0.4780", "0.4811"],
          ["−0.8 + π", "(1 + |z|² − 2 Re z)/4", "0.1398", "0.1377"],
          ["−0.8 + π/2", "(1 + |z|² + 2 Im z)/4", "0.1348", "0.1322"],
          ["−0.8 + 3π/2", "(1 + |z|² − 2 Im z)/4", "0.4830", "0.4851"],
          ["Re z = first − second", "", "0.3382", "0.3434"],
          ["Im z = third − fourth", "", "−0.3482", "−0.3529"],
        ],
      },
      after: [
        "Huggins, Lee, Baek, O’Gorman and Whaley (New Journal of Physics, 2020) used the particle-number version of this idea for their non-orthogonal VQE. If the ansatz circuits conserve fermionic excitation number and act trivially on the vacuum, controlled-SWAPs into a vacuum register let uncontrolled circuits behave as controlled ones, and the ancilla’s Z expectation gives Re⟨φᵢ|φⱼ⟩ and, combined with a measurement of H, Re⟨φᵢ|H|φⱼ⟩. In simulations of H₄ (8 qubits) and hexatriene (12 qubits) they report a measurement cost orders of magnitude above ordinary VQE: for H₄, a cost constant of about 5.3 × 10⁴ E_h² for the non-adaptive scheme against about 28 E_h².",
        "Russo, Rudinger, Morrison and Baczewski (Physical Review Letters, 2021) applied the reference-state idea to energy differences. They prepare (|E_a⟩ + e^(iβ)|E_b⟩)/√2 for two eigenstates, evolve, undo the preparation and measure, with β = 0 and π/2 giving cosine and sine signals of kθ_ab; robust phase estimation then refines θ_ab with k = 2^g. No ancilla and no controlled evolution is needed, because both states are eigenstates and only their phase difference is read.",
      ],
    },
    {
      heading: "What has been run on hardware, and what it did and did not show",
      body: [
        "As a measurement primitive, the Hadamard test has no record table. The two experiments below show the usual trade: the controlled evolution is replaced by a control on cheap state preparation, or by none. Numbers are the authors’ reported values.",
        "Russo and co-workers ran their control-free energy-difference method on IBM’s Vigo processor: H₂ in the STO-6G basis on two qubits (Bravyi–Kitaev mapping), three pairwise energy differences along the dissociation curve, at most 11 CNOTs per circuit. With 1,024 repetitions per circuit, the mean error fell roughly as 1/2^g across generations. They also report that simulations with IBM’s calibration-based noise model predicted errors almost an order of magnitude smaller than those observed on the device.",
        "Yoshioka and co-workers (Nature Communications, 2025) ran Krylov quantum diagonalization of the spin-½ antiferromagnetic Heisenberg model on heavy-hex lattices with up to 56 sites on ibm_montecarlo, a 133-qubit IBM Heron R1 processor, using qubit subsets of 57, 45 and 43 qubits including the ancilla. Instead of controlling the time evolution, they control the reference-state preparation and use the classically computed phase the evolution gives the all-zero state; X or Y on the ancilla then gives real or imaginary parts. Each experiment used a Krylov dimension of 10, with r second-order Trotter steps costing 4r + 1 two-qubit layers. For two of the three particle-number sectors the energies agreed with ideal simulation within the reported standard deviations; in the third the estimate fell below the true lowest energy, which the authors attribute to noise-induced leakage out of the symmetry sector.",
      ],
      table: {
        caption: "Two hardware uses of Hadamard-test ideas, as reported by their authors (papers opened 28 December 2026), and this page’s illustrative noise simulation of the standard test for comparison.",
        headers: ["Work", "Year", "Device", "Size", "What was measured", "Control used"],
        rows: [
          ["Russo, Rudinger, Morrison, Baczewski", "2021", "IBM Vigo", "2 system qubits, no ancilla, at most 11 CNOTs", "Pairwise energy differences of H₂ (STO-6G)", "None: superposition of two eigenstates"],
          ["Yoshioka et al. (IBM and collaborators)", "2025", "IBM Heron R1 ibm_montecarlo (133 qubits)", "Up to 56 sites, 57 qubits with ancilla, Krylov dimension 10", "Krylov matrix elements for 2D Heisenberg models", "Ancilla controls only the reference-state preparation"],
          ["This page, simulation only", "2026", "Qiskit Aer with depolarising noise on each CNOT", "2 system qubits plus ancilla, 8 CNOTs", "z of the worked example", "Full controlled Trotter step"],
        ],
      },
      after: [
        "Neither experiment shows an advantage over classical computation: two-qubit H₂ is solved exactly on paper, and the Krylov paper compares with ideal classical simulation of the same circuits. They show that phase-sensitive amplitudes can be read on current hardware when the controlled evolution is avoided, and that noise can push subspace energies below the true value through leakage.",
        "For the standard test with a controlled step, this page’s illustrative noise model (depolarising error with probability p on each of the 8 CNOTs, 200,000 shots per circuit) gives a sense of the bias. At p = 0.5%, 1%, 2% and 5% the estimated |z| was 0.4692, 0.4538, 0.4238 and 0.3474 against the exact 0.4854, while arg z was −0.798, −0.795, −0.788 and −0.771 radians against −0.800. This noise mostly shrinks z toward zero while the angle survives, one reason methods that read angles tolerate noise better than methods that read magnitudes.",
      ],
    },
    {
      heading: "Sampling, amplitude estimation or phase estimation: choosing the estimator",
      body: [
        "A Hadamard test with N runs gives error of order 1/√N. Knill, Ortiz and Somma (2007) showed that the same overlap tr(Uρ) can be estimated with resources of order 1/p for precision p by combining the one-ancilla construction with amplitude and phase estimation, which they describe as optimal for parameter estimation; they also note that improving confidence costs only a factor of order |log(1 − c)| for confidence level c. The price is coherence: the order 1/p applications run in one coherent sequence that also needs the state preparation and its inverse.",
        "Phase estimation is the right tool when |ψ⟩ is close to an eigenstate and the eigenphase itself is wanted. Kitaev’s 1995 paper already makes the point that repeating the single test gives precision polynomial in the number of runs, and introduces controlled powers of U to reach exponentially fine precision; the quantum-phase-estimation and iterative-phase-estimation pages carry that story. When |ψ⟩ is a mixture of eigenstates and the average is what is needed, as for Krylov matrix elements, sampling Hadamard tests is the natural choice on current machines.",
      ],
      table: {
        caption: "Runs needed per part for a 95% interval of half-width ε with the Hadamard test, for this page’s example (variance 0.8856), the worst case (variance 1) and Hoeffding’s bound, next to the 1/ε scale of coherent methods with constant factors omitted. QuantumAtlas calculation, 28 December 2026.",
        headers: ["ε", "Normal approx., this example", "Normal approx., worst case", "Hoeffding", "1/ε scale (coherent, constants omitted)"],
        rows: [
          ["0.1", "340", "384", "738", "10"],
          ["0.03", "3,780", "4,268", "8,198", "33"],
          ["0.01", "34,022", "38,416", "73,778", "100"],
          ["0.001", "3,402,249", "3,841,600", "7,377,759", "1,000"],
        ],
      },
      after: [
        "The last column is a scale, not a cost: coherent protocols carry constant factors and need circuits about 1/ε times deeper than one Hadamard test, which noisy hardware rarely affords.",
      ],
    },
    {
      heading: "How to read claims built on Hadamard tests",
      body: [
        "Papers often report a number “measured with Hadamard tests” without its cost. These questions make such a claim checkable.",
      ],
      bullets: [
        "Which quantity, real or imaginary part, and of which operator? A real U-expectation needs one circuit; a complex amplitude needs two.",
        "How was U controlled? Compare the controlled circuit’s two-qubit gate count with the uncontrolled one; a factor of four, as in this page’s Trotter step, is typical for rotations, and generic compilation can be much worse.",
        "Was the control avoided? Control-free variants rely on a symmetry (particle number), a reference state with a known phase, or a Pauli structure that allows direct measurement. Check that the assumption holds for the circuit actually run, including noise that leaks out of the symmetry sector.",
        "How many shots, and what is |z|? The standard error is about √((1 − (Re z)²)/N) per part, and angle errors grow as 1/|z|.",
        "Is the reported value the circuit’s or the physics? Trotter error in the worked example moves z by 0.249, far more than shot noise at 1,000 shots.",
        "Does the claim imply a speedup? The Hadamard test itself has none; any advantage must come from the quantity being hard to compute classically, and the comparison should name the classical method.",
      ],
    },
  ],
  refs: [
    {
      title: "Quantum measurements and the Abelian Stabilizer Problem",
      url: "https://arxiv.org/pdf/quant-ph/9511026",
      publisher: "arXiv (A. Yu. Kitaev, 1995)",
      note: "Opened 28 December 2026. Read the full text on arXiv: Section 3 defines Ξ(U) = S Λ(U) S with a control bit, gives P(φ, 0) = ½(1 + cos 2πφ) for an eigenvector, notes that iU in place of U gives the sine, and uses controlled powers U^(2^j) to beat the polynomial cost of repetition. The abstract page gave the submission date of 20 November 1995.",
    },
    {
      title: "Quantum Algorithms Revisited",
      url: "https://arxiv.org/pdf/quant-ph/9708016v1",
      publisher: "arXiv; Proceedings of the Royal Society A (R. Cleve, A. Ekert, C. Macchiavello, M. Mosca)",
      note: "Opened 28 December 2026. Read the full text: Section 1 draws H, controlled-U, H on |0⟩|u⟩ with outcome probabilities cos²(φ/2) and sin²(φ/2), calls the sequence the kernel of quantum algorithms, links it to Deutsch’s problem and credits Kitaev. The abstract page gave submission on 8 August 1997 and DOI 10.1098/rspa.1998.0164.",
    },
    {
      title: "On the Power of One Bit of Quantum Information",
      url: "https://arxiv.org/abs/quant-ph/9802037",
      publisher: "arXiv; Physical Review Letters (E. Knill, R. Laflamme)",
      note: "Opened 28 December 2026. Checked the abstract page: submitted 12 February 1998, DOI 10.1103/PhysRevLett.81.5672; the abstract describes computation from a highly mixed initial state with readout of the expectation of σz on the first bit, able to perform physics simulations with no known efficient classical algorithm.",
    },
    {
      title: "A Polynomial Quantum Algorithm for Approximating the Jones Polynomial",
      url: "https://arxiv.org/pdf/quant-ph/0511096",
      publisher: "arXiv (D. Aharonov, V. Jones, Z. Landau)",
      note: "Opened 28 December 2026. Read the full text (v2, April 2006): Section 2.2 is titled “The Hadamard Test” and gives the circuit, the ±1 output with expectation Re⟨α|Q|α⟩, and the (|0⟩ − i|1⟩)/√2 start for the imaginary part; checked the main theorems on additive approximation of the Jones polynomial at roots of unity in time polynomial in strands, crossings and k.",
    },
    {
      title: "Optimal Quantum Measurements of Expectation Values of Observables",
      url: "https://arxiv.org/pdf/quant-ph/0607019",
      publisher: "arXiv; Physical Review A (E. Knill, G. Ortiz, R. D. Somma)",
      note: "Opened 28 December 2026. Read the full text: the baseline one-ancilla conditional-U circuit gives tr(Uρ) from σx and σy with 1/√N precision; the overlap estimation algorithm built on amplitude and phase estimation uses resources of order 1/p; confidence improves at a cost of order |log(1 − c)|. The abstract page gave DOI 10.1103/PhysRevA.75.012328.",
    },
    {
      title: "Evaluating analytic gradients on quantum hardware",
      url: "https://arxiv.org/pdf/1811.11184",
      publisher: "arXiv; Physical Review A (M. Schuld, V. Bergholm, C. Gogolin, J. Izaac, N. Killoran)",
      note: "Opened 28 December 2026. Read the full text: the parameter-shift rule needs two evaluations of the same circuit with a shifted parameter, while the general ancilla scheme conditions gates on one ancilla and needs controlled versions of the gates. The abstract page gave submission on 27 November 2018 and DOI 10.1103/PhysRevA.99.032331.",
    },
    {
      title: "Methodology for replacing indirect measurements with direct measurements",
      url: "https://www.arxiv.org/abs/1901.00015",
      publisher: "arXiv; Physical Review Research (K. Mitarai, K. Fujii)",
      note: "Opened 28 December 2026. The abstract page gives Phys. Rev. Research 1, 013006 (2019); the full text (www.arxiv.org/pdf/1901.00015) shows the Hadamard test as the indirect measurement, Result 1 (Pauli-sum U measured directly, order 1/ε² cost), Result 3 for gradients, metric tensors, Hessians and OTOCs, and the exponential growth in the number of replaced controlled gates.",
    },
    {
      title: "A Non-Orthogonal Variational Quantum Eigensolver",
      url: "https://arxiv.org/pdf/1909.09114",
      publisher: "arXiv; New Journal of Physics (W. J. Huggins, J. Lee, U. Baek, B. O’Gorman, K. B. Whaley)",
      note: "Opened 28 December 2026. Read the full text: control-free construction for excitation-number-conserving circuits acting trivially on the vacuum, ancilla ⟨Z⟩ = Re⟨φᵢ|φⱼ⟩, cat-state depth trade-off for controlled swaps, H₄ (8 qubits) and hexatriene (12 qubits) simulations and measurement-cost constants against regular VQE. The abstract page gave DOI 10.1088/1367-2630/ab867b.",
    },
    {
      title: "Evaluating energy differences on a quantum computer with robust phase estimation",
      url: "https://arxiv.org/pdf/2007.08697",
      publisher: "arXiv; Physical Review Letters (A. E. Russo, K. M. Rudinger, B. C. A. Morrison, A. D. Baczewski)",
      note: "Opened 28 December 2026. Read the full text: superposition of two eigenstates with phase β = 0 or π/2 and no ancilla or controlled unitary, IBM Vigo, H₂ in STO-6G mapped to two qubits, at most 11 CNOTs, 1,024 repetitions per circuit, error scaling near 1/2^g, and hardware errors almost an order of magnitude above noise-model predictions. The abstract page gave DOI 10.1103/PhysRevLett.126.210501.",
    },
    {
      title: "Krylov diagonalization of large many-body Hamiltonians on a quantum processor",
      url: "https://arxiv.org/html/2407.14431v3",
      publisher: "arXiv; Nature Communications (N. Yoshioka, M. Amico, W. Kirby et al., IBM Quantum and collaborators)",
      note: "Opened 28 December 2026. Read the HTML full text: controlled preparation of the reference state instead of controlled time evolution, using the classically computable phase of the all-zero state; ibm_montecarlo Heron R1 with 133 qubits; up to 56 sites with 57, 45 and 43 qubits used; Krylov dimension 10; 4r + 1 two-qubit layers for r second-order Trotter steps; the k = 1 sector fell below the true energy, attributed to leakage. The RePEc record gave Nature Communications vol. 16 (2025), DOI 10.1038/s41467-025-59716-z.",
    },
  ],
};
