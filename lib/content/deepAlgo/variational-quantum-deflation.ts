import type { DeepProfile } from "../deepTypes";

export const variationalQuantumDeflation: DeepProfile = {
  checkedOn: "December 26, 2026",
  sections: [
    {
      heading: "The penalty condition and what the 2019 Quantum paper showed",
      body: [
        "Higgott, Wang and Brierley write the cost for the k-th state as F(λₖ) = ⟨ψ(λₖ)|H|ψ(λₖ)⟩ + Σᵢ βᵢ |⟨ψ(λₖ)|ψ(λᵢ)⟩|², with i running from 0 to k − 1, and note that it equals the expectation value of Hₖ = H + Σᵢ βᵢ|i⟩⟨i| when the earlier states are exact eigenstates. Their condition is that each βᵢ exceed Eₖ − Eᵢ, together with an ansatz expressive enough to reach the k-th eigenstate; then the minimum of F is Eₖ. Because every such gap is at most the spectral width Δ = E_max − E₀, it is enough to know Δ, and for H = Σⱼ cⱼPⱼ they bound it by 2‖H‖ ≤ 2Σⱼ|cⱼ|. Δ can also be estimated by running VQE on H and on −H.",
        "When even that is unknown, they suggest a self-correcting search: try a value, and if the minimum lands on the trial value rather than below it, increase it and run again, which takes a number of runs logarithmic in Eₖ − E₀. They connect the method to Hotelling’s deflation in principal component analysis, which corresponds to the special choice βᵢ = E′ − Eᵢ for a constant E′ at or above the top of the spectrum, and they mention projection and Schur-complement deflation as alternatives without testing them.",
        "The paper proves two further results that matter in practice. Appendix A bounds the number of samples per cost evaluation by (Σⱼ|cⱼ| + ½Σᵢβᵢ)²/ε², against (Σⱼ|cⱼ|)²/ε² for VQE. Section 6 and Appendix D treat an imperfect ground state: the error in E₁ is linear in the ground-state error, with a lower-side factor β₀(E₁ − E₀)/(β₀ − (E₁ − E₀)) and an upper-side factor β₀. For this page’s chain that lower-side factor is 1.27 at β₀ = 3 and 8.10 at β₀ = 1, so penalties close to the gap amplify inherited errors.",
      ],
      table: {
        caption: "What the published version reports for its numerical tests (authors’ values from the Quantum paper, version dated 28 June 2019).",
        headers: ["Item", "Reported value"],
        rows: [
          ["Test system", "H₂, STO-3G basis, over a range of bond lengths, compared with exact diagonalisation"],
          ["Ansatz", "Generalised unitary coupled cluster (UCCGSD) on the Hartree–Fock reference"],
          ["Penalty", "β = 3 hartree for every earlier state"],
          ["Optimiser", "Nelder–Mead with tolerances 10⁻², best of two random starts"],
          ["Accuracy with exact expectation values", "Median error below 4 × 10⁻⁶ hartree for all six levels, against chemical accuracy of 1.6 × 10⁻³ hartree; a three-fold degenerate level was resolved"],
          ["Sampling study", "Bond length 0.7414 Å; 10⁶, 10⁷ and 10⁸ samples per Hamiltonian term and per overlap; 225 runs per setting, about 20% discarded because states came out in the wrong order"],
          ["Sampling result", "Lowest four states within chemical accuracy at 10⁶ samples; error grows for the fourth and fifth excited states, and the fifth needs 10⁷"],
        ],
      },
      after: [
        "The paper reports no noise simulation of its own. It argues that the compute-uncompute overlap keeps VQE’s robustness to systematic control errors, because the inverse circuit can be refitted by maximising its overlap with the state actually prepared, and it describes symmetry-based post-selection that discards outcomes with the wrong electron number.",
      ],
    },
    {
      heading: "Three ways to measure the penalty overlap",
      body: [
        "The penalty needs |⟨ψᵢ|ψ⟩|² for states that exist only as circuits. Higgott and co-authors give three options, listed below, and the swap-test page on this site explains the swap test in detail with its own example.",
      ],
      table: {
        caption: "Overlap estimators discussed by Higgott, Wang and Brierley (their stated costs; n is the number of qubits in the ansatz, ε the target precision).",
        headers: ["Method", "Qubits", "Extra depth", "Shots for precision ε", "What is measured"],
        rows: [
          ["Compute-uncompute, R(λᵢ)†R(λ)|0…0⟩", "n", "About one more ansatz", "O(1/ε²)", "Fraction of all-zeros outcomes"],
          ["Standard swap test", "2n + 1", "O(n) controlled swaps", "O(1/ε²)", "Ancilla bit"],
          ["Destructive swap test", "2n", "O(1), Bell-basis measurements", "O(1/ε²)", "Bit-wise parities, post-processed classically"],
          ["Phase-estimation-based circuits", "More than 2n", "Much deeper", "O(1/ε) with α-QPE", "Phase estimates"],
        ],
      },
      after: [
        "In this page’s three-qubit example the energy circuit has 4 CNOTs and the compute-uncompute circuit 8. In Qiskit 2.6.3 with Qiskit Aer 0.18.4, 20,000 shots of the compute-uncompute circuit between pairs of found states returned the all-zeros outcome 0 times, and 20,000 times for a state with itself. For a deliberately non-orthogonal pair, made by shifting one angle of the ground-state circuit by 0.8, the exact overlap is 0.8484 and the 20,000-shot estimate was 0.8482. Run on 26 December 2026.",
      ],
    },
    {
      heading: "Worked example: the three lowest levels of a three-spin Ising chain",
      body: [
        "The Hamiltonian is H = −Z₀Z₁ − Z₁Z₂ − X₀ − X₁ − X₂, an open transverse-field Ising chain with coupling and field both equal to 1. It is our own illustration, chosen because its levels are well separated and its five Pauli terms fall into just two measurement settings (all qubits in Z, all in X). This differs from the one-qubit and two-qubit penalty examples in the VQE lesson and from the two-qubit Hamiltonian on the VQE algorithm page.",
        "Exact diagonalisation of the 8 × 8 matrix gives the spectrum −3.493959, −2.603875, −1.000000, −0.109916, 0.109916, 1.000000, 2.603875 and 3.493959. The gaps that matter are E₁ − E₀ = 0.890084, E₂ − E₁ = 1.603875 and E₂ − E₀ = 2.493959. Σⱼ|cⱼ| = 5, so the Higgott bound on the width is 10; the true width is 6.987918.",
        "The ansatz is hardware-efficient: RY rotations on all three qubits, then L repetitions of CNOT(0→1), CNOT(1→2) and a new RY layer. With L = 1 (6 angles), plain VQE reaches only −3.484435, an error of 9.52 × 10⁻³ with ground-state fidelity 0.997973. With L = 2 (9 angles, 4 CNOTs) it reaches the exact ground energy, so L = 2 is used for VQD. Each state was optimised with BFGS from 20 random starts, using parameter-shift gradients (two shifted cost evaluations per angle) and β = 3 for every penalty.",
      ],
      table: {
        caption: "VQD trace for the three-spin chain, L = 2, β = 3 (noiseless simulation for this page, 26 December 2026). Circuit executions count 2 energy settings plus one overlap circuit per earlier state for every cost evaluation, including the 18 evaluations in each parameter-shift gradient.",
        headers: ["State", "Exact energy", "VQD energy", "Fidelity with exact eigenstate", "Overlap with earlier found states", "Median cost + gradient calls", "Median circuit executions"],
        rows: [
          ["0", "−3.493959", "−3.493959", "1.00000000", "none", "32 + 32", "1,235"],
          ["1", "−2.603875", "−2.603875", "1.00000000", "1.6 × 10⁻¹⁹", "25 + 25", "1,425"],
          ["2", "−1.000000", "−1.000000", "1.00000000", "3.7 × 10⁻¹⁶ and 9.2 × 10⁻¹⁹", "27 + 27", "2,052"],
        ],
      },
      code: {
        caption: "A minimal VQD for the chain (23 lines, finite-difference BFGS rather than parameter-shift gradients, 10 starts per state). Run on 26 December 2026 with Python 3.13, NumPy 2.5.3 and SciPy 1.18.1; it printed the four lines given below the listing.",
        lines: [
          "import numpy as np",
          "from scipy.optimize import minimize",
          "from functools import reduce",
          "X, Z, I = np.array([[0., 1], [1, 0]]), np.diag([1., -1]), np.eye(2)",
          "kr = lambda *m: reduce(np.kron, m)",
          "H = -kr(Z, Z, I) - kr(I, Z, Z) - kr(X, I, I) - kr(I, X, I) - kr(I, I, X)",
          "ry = lambda t: np.array([[np.cos(t/2), -np.sin(t/2)], [np.sin(t/2), np.cos(t/2)]])",
          "def cnot(c, t):  # permutation matrix, qubit 0 = leftmost factor",
          "    perm = [b ^ (1 << (2 - t)) if b >> (2 - c) & 1 else b for b in range(8)]",
          "    return np.eye(8)[perm].T",
          "ENT = cnot(1, 2) @ cnot(0, 1)",
          "def psi(th):  # L = 2 layers: 9 RY angles, 4 CNOTs",
          "    th = th.reshape(3, 3); s = kr(*map(ry, th[0]))[:, 0]",
          "    for l in (1, 2): s = kr(*map(ry, th[l])) @ ENT @ s",
          "    return s",
          "rng, found = np.random.default_rng(3), []",
          "for k in range(3):",
          "    cost = lambda th: psi(th) @ H @ psi(th) + sum(3.0 * (f @ psi(th))**2 for f in found)",
          "    best = min((minimize(cost, rng.uniform(0, 2*np.pi, 9), method='BFGS')",
          "                for _ in range(10)), key=lambda r: r.fun)",
          "    found.append(psi(best.x))",
          "    print(f'k={k}: E = {found[-1] @ H @ found[-1]:.6f}')",
          "print('exact:', np.round(np.linalg.eigvalsh(H)[:3], 6))",
        ],
      },
      after: [
        "Output: k=0: E = −3.493959; k=1: E = −2.603875; k=2: E = −1.000000; exact: [−3.493959 −2.603875 −1.]. A Qiskit Statevector evaluation of the same three parameter sets gave the same three energies to six decimals.",
        "Over all 60 runs (20 per state) the noiseless search used 104,553 circuit executions. On hardware each execution would be repeated for many shots, so this count multiplies the shot budget rather than replacing it.",
      ],
    },
    {
      heading: "Penalties below the gap: the collapse rule in numbers",
      body: [
        "With exact earlier states, the minimum of the k-th cost is min(Eₖ, E₀ + β₀, …, Eₖ₋₁ + βₖ₋₁). For state 1 on the chain the threshold is β₀ > 0.890084. For state 2 both β₀ > 2.493959 and β₁ > 1.603875 are needed. The table checks every case by running the full search with 20 random starts.",
      ],
      table: {
        caption: "VQD on the three-spin chain with deliberately varied penalties (noiseless simulation for this page). A collapsed run returns an earlier state; its reported cost equals that state’s energy plus its β.",
        headers: ["Target", "β₀", "β₁", "Energy found", "Overlap with ψ₀", "Overlap with ψ₁", "Cost reported", "Outcome"],
        rows: [
          ["E₁", "0.5", "none", "−3.493959", "1.0", "none", "−2.993959", "Collapsed to E₀"],
          ["E₁", "0.85", "none", "−3.493959", "1.0", "none", "−2.643959", "Collapsed to E₀"],
          ["E₁", "0.95", "none", "−2.603875", "9 × 10⁻¹⁷", "none", "−2.603875", "Correct"],
          ["E₁", "50", "none", "−2.603875", "2 × 10⁻²²", "none", "−2.603875", "Correct"],
          ["E₂", "3.0", "1.5", "−2.603875", "4 × 10⁻¹⁷", "1.0", "−1.103875", "Collapsed to E₁"],
          ["E₂", "3.0", "1.0", "−2.603875", "5 × 10⁻²⁰", "1.0", "−1.603875", "Collapsed to E₁"],
          ["E₂", "2.0", "2.0", "−3.493959", "1.0", "1 × 10⁻¹⁹", "−1.493959", "Collapsed to E₀"],
          ["E₂", "2.6", "1.7", "−1.000000", "2 × 10⁻¹⁵", "6 × 10⁻¹⁶", "−1.000000", "Correct"],
        ],
      },
      after: [
        "Two lessons follow. First, the reported cost is not a safe diagnostic: with β₁ = 1.5 the run reports −1.103875, below the true E₂ = −1, and with β₀ = β₁ = 2 it reports −1.493959. Only the overlaps reveal the collapse. Second, the margin needed is small when the gap is known: β₀ = 2.6 and β₁ = 1.7 exceed their thresholds by about 0.1 and work.",
        "Near the threshold the search was slower. For state 1 the median run needed 2,251 circuit executions at β = 0.5, 3,591 at β = 0.85, 3,135 at β = 0.95, 2,565 at β = 1.0, 1,425 at β = 3 and 2,137 at β = 50, so a moderate penalty was also the cheapest in this noiseless test. Starting from β = 0.25 and doubling after each collapse reaches 1.0 on the third run, which is above the gap.",
      ],
    },
    {
      heading: "How errors in earlier states carry forward",
      body: [
        "A real ground state is never exact. On the chain, the L = 1 VQE state has infidelity 2.03 × 10⁻³, and the expected first test is to deflate it instead of the exact state. Here the answer is surprising: the deflated searches for E₁ and E₂ stay exact. The reason is a symmetry. H commutes with the parity X₀X₁X₂; E₀ has parity +1 while E₁ and E₂ have parity −1, and the L = 1 state’s error lies entirely in the +1 sector, with weights 0.001046 on the fourth eigenstate and 0.000981 on the seventh. Deflating a state with no component on E₁ or E₂ cannot move those levels.",
        "To see the effect Higgott and co-authors analyse, the ground state has to be contaminated by the target state itself. The test below uses |ψ̃₀⟩ = √(1 − ε)|E₀⟩ + √ε|E₁⟩ and computes the exact lowest eigenvalue of H + β|ψ̃₀⟩⟨ψ̃₀|, which is what a perfect VQD search would return.",
      ],
      table: {
        caption: "Lowest eigenvalue of the deflated Hamiltonian when the deflated ground state carries an admixture ε of the first excited state (exact linear algebra for this page). True E₁ = −2.603875.",
        headers: ["β", "Deflated minimum, ε = 0.01", "Error, ε = 0.01", "Deflated minimum, ε = 0.001", "Error, ε = 0.001"],
        rows: [
          ["1.0", "−2.658102", "−0.054226", "−2.611451", "−0.007576"],
          ["1.5", "−2.625032", "−0.021156", "−2.606057", "−0.002181"],
          ["3.0", "−2.616456", "−0.012581", "−2.605140", "−0.001265"],
          ["10", "−2.613636", "−0.009760", "−2.604852", "−0.000977"],
          ["50", "−2.612936", "−0.009060", "−2.604782", "−0.000906"],
          ["10,000", "−2.612777", "−0.008902", "−2.604766", "−0.000890"],
        ],
      },
      after: [
        "Every error is negative: the estimate of E₁ falls below the true value, so deflation with an imperfect earlier state does not give an upper bound. For large β the penalty forces exact orthogonality to |ψ̃₀⟩, and the best orthogonal state is √ε|E₀⟩ − √(1 − ε)|E₁⟩, whose energy is E₁ − ε(E₁ − E₀); that limit is −2.612776 for ε = 0.01, matching the last row. Close to the gap the error is several times larger, in line with the β₀(E₁ − E₀)/(β₀ − (E₁ − E₀)) factor in the paper’s bound. Both results argue for a penalty well above the gap and for symmetry checks on the states found.",
      ],
    },
    {
      heading: "What the penalty costs in shots, and Qiskit’s default",
      body: [
        "The shot bound from Higgott and co-authors grows with the penalties. For the chain, Σⱼ|cⱼ| = 5. At a target precision of ε = 1.6 × 10⁻³ in the chain’s energy units (an illustrative choice equal to chemical accuracy in hartree), the bound is 9.77 × 10⁶ shots per energy estimate for VQE, 2.50 × 10⁷ for the third state with β = 3, 3 and 1.18 × 10⁹ with β = 50, 50: factors of 2.56 and 121. These are worst-case bounds, not measured costs.",
        "The same effect appears in a direct calculation. At 200 random parameter points of the state-1 search, with 1,000 shots per circuit, the median standard deviation of one cost estimate was 0.068 with β = 3 and 0.394 with β = 50. A noisier cost means a noisier optimisation, especially early on when overlaps are far from 0; at the solution the overlap is near 0 and its binomial variance vanishes.",
        "The qiskit-algorithms VQD class (version 0.4.0) chooses β for you if you pass none. The source sets each β to 10 times the sum of the absolute coefficients of the operator, which is 50 for the chain, five times the Higgott width bound. The class docstring describes the default as the mean square sum of the coefficients, which is not what the code computes. The code adds β times the fidelity returned by the fidelity primitive to the estimator’s energy, so the overlap method is whatever fidelity class the user supplies.",
      ],
    },
    {
      heading: "Subspace search on the same chain",
      body: [
        "Weighted SSVQE (Nakanishi, Mitarai and Fujii) applies one circuit U(θ) to orthogonal input states, here the computational basis states |000⟩, |001⟩ and |010⟩, and minimises 3E(|000⟩) + 2E(|001⟩) + 1E(|010⟩). Because U is unitary the three outputs stay orthogonal, and with decreasing weights the minimum, 3E₀ + 2E₁ + E₂ = −16.689629, is reached only when the outputs are the three lowest eigenstates in order. No β is needed and there is one optimisation, but each cost evaluation needs 6 circuits (3 inputs × 2 settings).",
      ],
      table: {
        caption: "Weighted SSVQE against VQD on the three-spin chain, same ansatz family (noiseless simulation for this page; BFGS with parameter-shift gradients; 20 starts for L ≤ 4, 10 for L ≥ 5). “Runs at best” counts runs within 10⁻⁶ of the best cost found at that depth.",
        headers: ["Method and depth", "Angles", "CNOTs per circuit", "Best cost", "Energies of the three outputs", "Runs at best", "Median circuit executions"],
        rows: [
          ["VQD, L = 2", "9 per state", "4 (energy), 8 (overlap)", "not applicable", "−3.493959, −2.603875, −1.000000", "20/20 per state", "4,712 for all three states"],
          ["SSVQE, L = 2", "9", "4", "−14.331018", "−3.180143, −1.851541, −1.087507", "10/20", "4,161"],
          ["SSVQE, L = 3", "12", "6", "−15.846248", "−3.228530, −2.546059, −1.068538", "20/20", "9,453"],
          ["SSVQE, L = 4", "15", "8", "−16.492787", "−3.484363, −2.447005, −1.145688", "9/20", "20,652"],
          ["SSVQE, L = 5", "18", "10", "−16.689629", "−3.493959, −2.603875, −1.000000", "8/10", "31,371"],
          ["SSVQE, L = 6", "21", "12", "−16.689629", "−3.493959, −2.603875, −1.000000", "10/10", "21,846"],
          ["SSVQE, L = 8", "27", "16", "−16.689629", "−3.493959, −2.603875, −1.000000", "10/10", "17,490"],
        ],
      },
      after: [
        "At L = 3 every run reached the same cost, still 0.84 above the target, which points to the circuit, not the optimiser: one 12-angle unitary cannot map three basis states onto all three eigenstates. Individual SSVQE outputs can even sit below an eigenvalue, as −1.087507 does at L = 2, because only the weighted sum is bounded. In this test VQD reached all three levels with a 4-CNOT circuit and about 15% of the circuit executions SSVQE needed at its first successful depth (4,712 against 31,371), at the price of three sequential runs, a β to choose and 8-CNOT overlap circuits. Chen and co-authors (2024) report a similar pattern for LiH: VQD with a QCCSD ansatz averaged about 66 to 72 iterations against about 114 for SSVQE, with similar accuracy.",
      ],
    },
    {
      heading: "Other excited-state methods and how they differ",
      body: [
        "Deflation is one of several ways to reach excited states on near-term hardware. The table summarises what each optimises and what each extra measurement is, from the papers opened for this page; the subspace-expansion and Krylov pages on this site cover the two diagonalisation approaches in depth.",
      ],
      table: {
        caption: "Excited-state methods compared (descriptions and reported results from the cited papers; first-posting dates from arXiv identifiers).",
        headers: ["Method", "What is optimised", "Extra choices", "Extra quantum measurements", "Reported tests"],
        rows: [
          ["VQD (Higgott, Wang, Brierley; 2018)", "One circuit per state, in sequence", "β per earlier state", "One overlap circuit per earlier state", "H₂ simulation; LiH on ibmq Rome with 2 qubits (Ibe et al.)"],
          ["SSVQE (Nakanishi, Mitarai, Fujii; 2018)", "One circuit for all states, on orthogonal inputs", "Decreasing weights", "Energy of each input state", "4-qubit Ising and helium hydride simulations; 4- and 8-qubit spin chains on a 16-qubit device (Han et al., 2023)"],
          ["MC-VQE (Parrish, Hohenstein, McMahon, Martínez; 2019)", "One entangler for all CIS reference states, then a small diagonalisation", "Choice of reference states", "Contracted Hamiltonian matrix elements", "18-chromophore exciton model (2¹⁸ = 262,144 amplitudes) in noiseless simulation, excitation energies within tens of µeV"],
          ["qEOM (Ollitrault et al.; 2019)", "Ground state only", "Excitation operator set", "Commutator matrix elements on the ground state", "LiH on 4 qubits of the 20-qubit IBM Q Poughkeepsie"],
          ["Folded spectrum, FS-VQE (Cadi Tazi and Thom; 2024)", "One circuit minimising ⟨(H − ω)²⟩ near a target ω", "Target energy ω", "The squared Hamiltonian: 15 to 24 Pauli strings for H₂, 1,578 to 111,615 for H₂O", "H₂ and LiH simulations only"],
        ],
      },
      after: [
        "The trade-offs are clear from the table. VQD and SSVQE optimise circuits for excited states directly; MC-VQE treats all states with one shared circuit, which its authors say gives roughly equal accuracy for ground and excited states; qEOM and subspace expansion need no new optimisation but inherit every error of the ground state. The folded spectrum can aim at a state in the middle of the spectrum without finding the lower ones first, but squaring H multiplies the measurement cost, which Cadi Tazi and Thom call the main limitation.",
      ],
    },
    {
      heading: "Hardware runs and what they did and did not show",
      body: [
        "Ibe and co-authors (arXiv February 2020, Physical Review Research) ran VQD on IBM’s ibmq Rome for LiH in the STO-3G basis with a two-electron, two-orbital active space, reduced to 2 qubits by parity mapping and symmetry tapering. They used a depth-4 RY and CZ circuit, the SPSA optimiser, 8,192 shots per evaluation and readout error mitigation, over 36 bond lengths from 0.5 to 4.0 Å. The text gives no numerical errors; their figure plots deviations from the exact values, and they state that runs optimised on hardware deviated more than runs in noisy simulation, suggesting Richardson extrapolation as a remedy. Their main result is the transition-amplitude method, checked in noiseless simulation on LiH with 12 qubits, diazene with 8 and azobenzene with 6, where VQD was more accurate than SSVQE and MC-VQE.",
        "Two larger hardware runs used other excited-state methods. Ollitrault and colleagues at IBM (arXiv October 2019) ran qEOM for LiH on 4 qubits of the 20-qubit IBM Q Poughkeepsie with a 6-CNOT circuit and zero-noise extrapolation at stretch factors 1, 1.25 and 1.5; they report excited-state errors of about 10⁻² hartree before mitigation and an improvement of about one order of magnitude after it. Han and co-authors (arXiv June 2023, Physical Review Research) used a 16-transmon ring with symmetry-preserving circuits and SSVQE, plus a total-spin penalty rather than an overlap penalty, and report the full 16-level spectrum of a 4-qubit Heisenberg chain with an average deviation of 0.13 (coupling 1); their ground energy was −6.570 ± 0.059 against the exact −6.464 (−3 − 2√3, which we confirmed). For 8-qubit Heisenberg and Ising chains they report the three lowest levels, with values shown only in figures.",
        "What these runs did not show: none involves more than a few qubits per state, none estimates a level that classical diagonalisation could not compute instantly, and none claims an advantage. The 2025 review by Bidart and co-authors on quantum chemistry beyond the ground state gives VQD one paragraph, notes that excited-state results inherit the ground state’s problems of ansatz fidelity, circuit depth and noise, and, in the part read for this page, cites no hardware VQD run.",
      ],
    },
    {
      heading: "Open questions and how to read excited-state VQE claims",
      body: [
        "The open questions are practical. How should β be set on a noisy device where the gaps, the overlaps and the energies are all estimated? How fast do errors build up along a sequence of ten or twenty states, where Higgott and co-authors already saw the fifth state needing ten times the samples of the first four? Can overlap circuits of twice the depth survive on hardware long enough for molecules of interest, or will methods that only measure the ground state win? And does any excited-state problem exist where a variational quantum method is both accurate and beyond classical reach? None of the sources opened for this page answers the last question.",
      ],
      bullets: [
        "Check the size: how many qubits per state, and could exact diagonalisation do the same problem?",
        "Check the reference: are energies compared with exact or high-level classical results, and is the error given in numbers or only in a figure?",
        "Check the overlaps: does the paper report the overlaps between found states, or only the energies? A collapsed run can report a plausible energy.",
        "Check the penalty: which β was used, how was it chosen, and was it above the gaps found?",
        "Check what ran on hardware: the optimisation, the final evaluation, or neither; some papers optimise in simulation and only evaluate on a device.",
        "Check the method name: SSVQE, qEOM and symmetry penalties are not VQD, even when a paper is described as excited-state VQE.",
      ],
    },
  ],
  refs: [
    { title: "Variational Quantum Computation of Excited States", url: "https://quantum-journal.org/papers/q-2019-07-01-156/pdf/", publisher: "Quantum (Higgott, Wang, Brierley), DOI 10.22331/q-2019-07-01-156; arXiv 1805.08138", note: "Opened 26 December 2026. Full published text: the cost function and effective Hamiltonian, the condition βᵢ > Eₖ − Eᵢ and the 2Σ|cⱼ| width bound, the compute-uncompute, destructive swap test and α-QPE overlap options, the H₂ STO-3G tests with UCCGSD and β = 3 Ha, the median error below 4 × 10⁻⁶ Ha, the 10⁶ to 10⁸ sampling study with about 20% wrong-order runs, the sample bound in Appendix A, the error-propagation bounds in Appendix D and the acceptance date of 14 June 2019." },
    { title: "Subspace-search variational quantum eigensolver for excited states", url: "https://arxiv.org/pdf/1810.09434", publisher: "arXiv 1810.09434 (Nakanishi, Mitarai, Fujii); Physical Review Research, DOI 10.1103/PhysRevResearch.1.033062", note: "Opened 26 December 2026. Full text: the unweighted and weighted cost functions, the orthonormal-input and decreasing-weight conditions, the remark that the swap test doubles the qubits, and the simulation-only tests on a 4-qubit transverse Ising model and helium hydride. The abstract page was also opened for the submission date (22 October 2018) and DOI." },
    { title: "Quantum Computation of Electronic Transitions using a Variational Quantum Eigensolver", url: "https://arxiv.org/pdf/1901.01234", publisher: "arXiv 1901.01234 (Parrish, Hohenstein, McMahon, Martínez)", note: "Opened 26 December 2026. Full text: the MC-VQE stages (CIS references, state-averaged entangler, contracted Hamiltonian, classical diagonalisation), the 18-chromophore B850 exciton model with 2¹⁸ = 262,144 amplitudes, deviations of tens of µeV, and that all results are noiseless simulations." },
    { title: "Quantum equation of motion for computing molecular excitation energies on a noisy quantum processor", url: "https://arxiv.org/pdf/1910.12890", publisher: "arXiv 1910.12890 (Ollitrault, Kandala, Chen, Barkoutsos, Mezzacapo, Pistoia, Sheldon, Woerner, Gambetta, Tavernelli)", note: "Opened 26 December 2026. Full text: the qEOM generalised eigenvalue problem built from ground-state commutators, the LiH run on 4 qubits of the 20-qubit IBM Q Poughkeepsie with 6 CNOTs, zero-noise extrapolation at stretch factors 1, 1.25 and 1.5, unmitigated excited-state errors of about 10⁻² Ha and the order-of-magnitude improvement." },
    { title: "Calculating transition amplitudes by variational quantum deflation", url: "https://web3.arxiv.org/pdf/2002.11724", publisher: "arXiv 2002.11724 (Ibe, Nakagawa, Earnest, Yamamoto, Mitarai, Gao, Kobayashi); Physical Review Research, DOI 10.1103/PhysRevResearch.4.013173", note: "Opened 26 December 2026. Full text (version 2): the overlap-based transition-amplitude formula, the noiseless comparison with SSVQE and MC-VQE on LiH (12 qubits), diazene (8) and azobenzene (6), and the ibmq Rome run for LiH on 2 qubits with a depth-4 RY and CZ circuit, SPSA, 8,192 shots and readout mitigation. The abstract page was also opened for the dates and DOI." },
    { title: "Multi-Level Variational Spectroscopy using a Programmable Quantum Simulator", url: "https://arxiv.org/pdf/2306.02110", publisher: "arXiv 2306.02110 (Han, Lyu, Zhou and co-authors); Physical Review Research, DOI 10.1103/PhysRevResearch.6.013015", note: "Opened 26 December 2026. Full text: the 16-transmon ring, symmetry-preserving circuits with SSVQE and total-spin penalty terms, about 6,000 repetitions per measurement, zero-noise extrapolation with 84 CNOTs per cycle for the 8-qubit ground state, the 4-qubit full-spectrum average deviation of 0.13 and the ground energy −6.570 ± 0.059 against −6.464. The abstract page was also opened for the date (3 June 2023) and DOI." },
    { title: "Source code for qiskit_algorithms.eigensolvers.vqd (Qiskit Algorithms 0.4.0)", url: "https://qiskit-community.github.io/qiskit-algorithms/_modules/qiskit_algorithms/eigensolvers/vqd.html", publisher: "Qiskit community", note: "Opened 26 December 2026. Checked the class docstring (orthogonality to previous states, k, the description of the default betas as a mean square sum, the link to arXiv 1805.08138) and the code that sets default betas to 10 times the sum of absolute coefficients and adds β times the fidelity to the estimator value; page last updated 9 September 2025." },
    { title: "Folded Spectrum VQE: A Quantum Computing Method for the Calculation of Molecular Excited States", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10976647", publisher: "Journal of Chemical Theory and Computation 20(6), 2491–2504 (2024), full text on PubMed Central (Cadi Tazi, Thom)", note: "Opened 26 December 2026. Full text: the (H − ω)² cost, Table 2 Pauli-string and group counts (H₂ 15 to 24 strings; H₂O 1,578 to 111,615 strings and 837 to 20,393 groups), the H₂ and LiH simulations, and the statement that current hardware is too limited for FS-VQE." },
    { title: "Crossing The Gap Using Variational Quantum Eigensolver: A Comparative Study", url: "https://arxiv.org/pdf/2405.11687", publisher: "arXiv 2405.11687 (Chen, Innan, Roy, Saroni), 2024", note: "Opened 26 December 2026. Full text: the VQD and weighted SSVQE comparison on LiH (6 qubits after tapering) and H₄ (8 qubits), average iteration counts of about 66 to 72 for VQD with QCCSD against about 114 for SSVQE, relative errors mostly below 0.1% for VQD, and that all results are simulations." },
    { title: "Quantum Computing Beyond Ground State Electronic Structure: A Review of Progress Toward Quantum Chemistry Out of the Ground State", url: "https://arxiv.org/pdf/2509.19709", publisher: "arXiv 2509.19709 (Bidart, Vaish, Kabengele, Pang, Liu, Rubenstein), September 2025", note: "Opened 26 December 2026. Full text read up to about 100,000 characters: the paragraph on VQD as a sequential extension of VQE with an overlap penalty, the statement that excited-state results inherit the ground state’s ansatz, depth and noise problems, and the hardware examples it lists, none of which is a VQD run." },
  ],
};
