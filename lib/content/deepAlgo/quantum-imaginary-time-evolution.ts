import type { DeepProfile } from "../deepTypes";

export const quantumImaginaryTimeEvolution: DeepProfile = {
  checkedOn: "December 24, 2026",
  sections: [
    {
      heading: "What the 2018 and 2019 papers established, and what they left open",
      body: [
        "Motta et al. (arXiv 1901.07653, posted 23 January 2019; Nature Physics 16, 205–210, 2020) state the central result of local-unitary QITE in terms of correlations. If the state at a given imaginary time has finite correlation length C, then the normalised effect of one small step e^(−Δτhₘ) on that state can be produced by a unitary acting on a domain of width at most O(C) qubits around the term’s support. On a d-dimensional cubic lattice the domain therefore holds O(C^d) qubits, and the paper bounds the measurements and classical storage per step by exp(O(C^d)). For fermions the authors state the domain scaling as a conjecture, not a proof.",
        "The same paper is careful about what this does not mean. It notes that a finite ground-state correlation length does not by itself give an efficient classical algorithm, so the result is not a dequantisation; but it also gives no case where the quantum method beats a classical one. When the domain is smaller than needed (inexact QITE), the energy is no longer guaranteed to fall at every step, although it stays a variational upper bound because it is the energy of a real state.",
        "Two further constructions come from the same trajectory. Quantum Lanczos builds a small Krylov space from the states reached at imaginary times that are multiples of 2Δτ; its overlap and Hamiltonian matrix elements reduce to quantities already recorded along the path, namely norms and energies. The paper states that diagonalising in that space is guaranteed to give an energy no higher than that of the last imaginary-time vector. Quantum METTS (minimally entangled typical thermal states) evolves random product states to β/2, measures, collapses to a new product state and repeats; in exact emulation of a 6-site Heisenberg chain the paper reports that a large enough domain reproduces the exact thermal average at each β.",
        "McArdle et al. (arXiv 1804.03023, npj Quantum Information 2019) proved nothing about running time. Their contribution is the update rule: McLachlan’s variational principle applied to imaginary time gives Σⱼ Aᵢⱼθ̇ⱼ = Cᵢ, with Aᵢⱼ the real part of ⟨∂ᵢφ|∂ⱼφ⟩ and Cᵢ the real part of −⟨∂ᵢφ|H|φ⟩, and an Euler step θ(τ + δτ) ≈ θ(τ) + A⁻¹C δτ. In the full text they count O(N_C N_H N_p + N_p² N_A) measurements per step against O(N_C N_H N_p) for gradient descent, where the extra term is the matrix A. For their LiH test they list 137 parameters and 181 Hamiltonian terms.",
      ],
    },
    {
      heading: "The four-qubit chain used on this page, traced through exact projection",
      body: [
        "Every number in this and the next five sections comes from this page’s own simulations, run with Python 3.13, NumPy 2.5.3 and SciPy 1.18.1 on 24 December 2026. The model is H = Σᵢ ZᵢZᵢ₊₁ + 0.7 Σᵢ Xᵢ + 0.25 Σᵢ Zᵢ on an open chain of four qubits: three antiferromagnetic couplings, a transverse field of 0.7 and a small longitudinal field of 0.25. The longitudinal field breaks the spin-flip symmetry that a plain transverse-field Ising chain has, so the ground state is not degenerate and |++++⟩ is not an eigenstate. The coefficients add up to α = 3 + 2.8 + 1 = 6.8, a number used later as the normalisation of a block encoding. The VQE lesson and the VQE algorithm page use two-qubit examples; this chain is larger and has a symmetry that changes the answer.",
        "The six lowest energies are −3.902177, −3.612059, −2.290588, −1.892177, −1.559324 and −0.757805, and the highest is 4.613382. The starting state |++++⟩ has energy exactly 2.8 (each X term gives +0.7, every Z and ZZ term gives 0) and overlap |⟨E₀|++++⟩| = 0.095454, so γ² = 0.009112. Most of its weight sits in high levels: 0.4404 on the level at 2.9764 and 0.3063 on the top level at 4.6134.",
        "The table follows the exact normalised state e^(−βH)|++++⟩ / ‖·‖. The energy falls from 2.8 to within 0.005 of E₀ by β = 2, and the infidelity then drops by roughly a factor of 25 for each further unit of β.",
      ],
      table: {
        caption: "Exact imaginary-time evolution from |++++⟩ on the four-qubit chain (this page’s simulation, 24 December 2026).",
        headers: ["β", "Energy ⟨H⟩", "E − E₀", "Infidelity 1 − |⟨E₀|ψ(β)⟩|²"],
        rows: [
          ["0", "2.800000", "6.70", "0.991"],
          ["0.25", "0.121597", "4.02", "0.855"],
          ["0.5", "−2.499773", "1.40", "0.484"],
          ["1", "−3.732251", "0.170", "0.0867"],
          ["1.5", "−3.876033", "0.0261", "0.0148"],
          ["2", "−3.897644", "0.00453", "0.00266"],
          ["3", "−3.902021", "1.55 × 10⁻⁴", "9.38 × 10⁻⁵"],
          ["4", "−3.902171", "5.75 × 10⁻⁶", "3.52 × 10⁻⁶"],
          ["6", "−3.902177", "8.67 × 10⁻⁹", "5.37 × 10⁻⁹"],
        ],
      },
      code: {
        caption: "Exact projection on the four-qubit chain. Run on 24 December 2026 with Python 3.13, NumPy 2.5.3 and SciPy 1.18.1; its printed output follows.",
        lines: [
          "import numpy as np",
          "from functools import reduce",
          "from scipy.linalg import expm",
          "I, X, Z = np.eye(2), np.array([[0, 1], [1, 0]]), np.diag([1, -1])",
          "def term(ops):  # ops: {qubit: matrix} on 4 qubits",
          "    return reduce(np.kron, [ops.get(q, I) for q in range(4)])",
          "H = sum(term({i: Z, i + 1: Z}) for i in range(3))",
          "H = H + sum(0.7 * term({i: X}) + 0.25 * term({i: Z}) for i in range(4))",
          "w, v = np.linalg.eigh(H)",
          "psi0 = np.ones(16) / 4  # |++++>",
          "print(\"E0 =\", round(w[0], 6), \" gap =\", round(w[1] - w[0], 6))",
          "print(\"overlap^2 with ground state =\", round((v[:, 0] @ psi0) ** 2, 6))",
          "for beta in [0, 0.5, 1, 2, 3, 4]:",
          "    phi = expm(-beta * H) @ psi0",
          "    phi /= np.linalg.norm(phi)",
          "    E = phi @ H @ phi",
          "    infid = 1 - (v[:, 0] @ phi) ** 2",
          "    print(f\"beta={beta:<4} E={E:+.6f}  E-E0={E - w[0]:.2e}  1-F={infid:.2e}\")",
        ],
      },
      after: [
        "Output: E0 = −3.902177, gap = 0.290117, overlap² with ground state = 0.009112; then beta = 0, 0.5, 1, 2, 3, 4 give E = +2.800000, −2.499773, −3.732251, −3.897644, −3.902021, −3.902171 and 1 − F = 9.91 × 10⁻¹, 4.84 × 10⁻¹, 8.67 × 10⁻², 2.66 × 10⁻³, 9.38 × 10⁻⁵, 3.52 × 10⁻⁶.",
      ],
    },
    {
      heading: "Why the starting state matters more than the spectral gap",
      body: [
        "The true gap E₁ − E₀ is 0.290117, which on its own would predict that the infidelity falls by only e^(2 × 0.29) ≈ 1.79 per unit of β. The computed fall between β = 3 and β = 4 is 26.6. The reason is the reflection that maps qubit i to qubit 3 − i. H is unchanged by it, so every eigenstate is either even or odd under it. The ground state is even, E₁ is odd, and |++++⟩ is even, so ⟨E₁|++++⟩ = 0 exactly and imaginary time never has to remove any E₁ weight. The lowest level that |++++⟩ does contain is E₂ = −2.290588, with weight 0.012120, which gives an effective gap Δ_eff = 1.611589 and a predicted ratio e^(2 × 1.6116) = 25.1.",
        "A starting state with a better overlap can still be slower if it breaks the symmetry. The Néel state |0101⟩ has energy −3.0, already close to E₀, and overlap squared 0.3098, thirty-four times that of |++++⟩. But reflection maps it to |1010⟩, so it is not even, and it puts weight 0.4097 on E₁. Now the true small gap controls the run, and reaching infidelity 10⁻³ takes β = 12.386, about 5.4 times longer than from |++++⟩. Symmetrising it to (|0101⟩ + |1010⟩)/√2 removes the E₁ weight, doubles the overlap to 0.6196, and cuts the time to β = 1.701.",
      ],
      table: {
        caption: "Imaginary time needed from three starting states on the same chain (this page’s simulation; β found on a grid of step 0.001).",
        headers: ["Starting state", "Energy", "γ² (ground-state weight)", "Weight on E₁", "β for 1 − F < 10⁻²", "β for 1 − F < 10⁻³"],
        rows: [
          ["|++++⟩", "2.8", "0.0091", "0", "1.614", "2.290"],
          ["|0101⟩ (Néel)", "−3.0", "0.3098", "0.4097", "8.402", "12.386"],
          ["(|0101⟩ + |1010⟩)/√2", "−3.0", "0.6196", "0", "1.060", "1.701"],
        ],
      },
      after: [
        "The rough estimate β ≈ ln((1 − γ²)/(γ²ε))/(2Δ_eff), which pretends that all excited weight sits at the effective gap, gives 2.88, 3.60 and 4.31 for ε = 10⁻², 10⁻³ and 10⁻⁴ from |++++⟩, against computed values of 1.614, 2.290 and 2.981. It overestimates because most of the starting weight sits in high levels that decay much faster. For any imaginary-time method, starting in the ground state’s symmetry sector can be worth more than a higher overlap.",
      ],
    },
    {
      heading: "Domain size in local-unitary QITE, measured on the chain",
      body: [
        "This page’s QITE implementation follows the construction in Motta et al. For each of the 11 terms, in a fixed order, it forms the target state e^(−Δτhₘ)|ψ⟩ / ‖·‖, takes the difference from |ψ⟩ divided by Δτ, and finds real coefficients aᵢ so that −i Σᵢ aᵢσᵢ|ψ⟩ matches that difference in the least-squares sense. The strings σᵢ run over every Pauli string on a contiguous block of D qubits containing the term, restricted to those with an odd number of Y factors, which is enough because H and the states are real. That gives 6, 28 and 120 strings per term for D = 2, 3 and 4, against 15, 63 and 255 unrestricted strings. The state is then multiplied by e^(−iΔτA), and the next term is processed. All runs use Δτ = 0.05, so 80 steps reach β = 4.",
        "On real hardware the expectation values in that fit come from measuring the D-qubit block, and 3^D Pauli measurement settings cover every string on D qubits. Counting one tomography per term per step gives 99, 297 and 891 settings per step for D = 2, 3 and 4, each repeated for enough shots to fix the expectation values. The circuit gains 11 D-qubit unitaries per step, 880 after 80 steps.",
      ],
      table: {
        caption: "Local-unitary QITE on the four-qubit chain from |++++⟩, Δτ = 0.05 (this page’s simulation, 24 December 2026). Exact energies for comparison: −3.7323, −3.8976 and −3.9022.",
        headers: ["Domain D", "Strings per term", "Settings per step (11 × 3^D)", "E at β = 1", "E at β = 2", "E at β = 4", "E − E₀ at β = 4"],
        rows: [
          ["2", "6", "99", "−3.2244", "−3.4868", "−3.3705", "0.532"],
          ["3", "28", "297", "−3.5997", "−3.8701", "−3.8744", "0.028"],
          ["4 (whole chain)", "120", "891", "−3.7738", "−3.8986", "−3.8980", "0.0042"],
        ],
      },
      after: [
        "With D = 4 the domain covers the whole chain, the fit is exact, and QITE reproduces the normalised product of the 11 exact factors e^(−Δτhₘ) to the printed digits; its only error is the splitting error of the next section. At β = 2 it even runs ahead of the exact path (−3.8986 against −3.8976). With D = 3 the fit leaves a residual and the energy settles about 0.028 above E₀, with the same plateau at Δτ = 0.02 (−3.8751 at β = 4), so the error is from the domain and not the step. With D = 2 the energy is lowest among the sampled times at β = 2 (−3.4868), then rises to −3.3705 at β = 4 and −2.9154 at β = 6. That is the non-monotonic behaviour Motta et al. describe for MAXCUT with D = 2, where they suggest reading the energy at the first point where it stops falling. On this chain that rule gives an answer 0.42 above E₀.",
      ],
    },
    {
      heading: "The McLachlan update on three circuit depths",
      body: [
        "The fixed circuit used here is a layer of RY rotations on all four qubits followed by L repetitions of a CNOT chain (qubits 0→1, 1→2, 2→3) and another RY layer, so it has 4(L + 1) angles and 3L CNOTs. Starting all first-layer angles at π/2 and the rest at 0 prepares exactly |++++⟩, so the variational run starts from the same state as the exact one. The derivatives ∂ᵢ|φ⟩ are taken by finite differences on the state vector, which a device would replace with extra circuits; A and C are then formed, (A + λI)θ̇ = C is solved, and the angles move by Δτθ̇ with Δτ = 0.01.",
        "To separate tracking error from expressiveness, the lowest energy each circuit can reach at all was found by BFGS minimisation from 30 random starts. The update gets to within 10⁻⁴ of that floor in each case. At L = 1 the circuit simply cannot represent the ground state, and the imaginary-time path ends at its best point, 0.045 above E₀. At L = 2 and L = 3 the update follows the exact path closely: at β = 2 the energies are −3.8979 and −3.8978, against the exact −3.8976.",
      ],
      table: {
        caption: "Variational imaginary-time update on the four-qubit chain, Δτ = 0.01, λ = 10⁻⁴ (this page’s simulation, 24 December 2026). Quantities per step count the distinct entries of the symmetric matrix A plus the N_p × 11 terms of C.",
        headers: ["Layers L", "Angles", "CNOTs", "Quantities per step", "E at β = 1", "E at β = 2", "E at β = 4", "Lowest energy the circuit can reach"],
        rows: [
          ["1", "8", "3", "36 + 88 = 124", "−3.5390", "−3.8460", "−3.8569", "−3.85694"],
          ["2", "12", "6", "78 + 132 = 210", "−3.7349", "−3.8979", "−3.9019", "−3.90191"],
          ["3", "16", "9", "136 + 176 = 312", "−3.7343", "−3.8978", "−3.9022", "−3.90218"],
        ],
      },
      after: [
        "The regulariser is not a detail. With λ = 10⁻⁸ instead of 10⁻⁴ the same 16-angle circuit lags badly: −3.8746 at β = 4 and −3.8992 only at β = 8, with infidelity 0.095 at β = 4 against 6.3 × 10⁻⁶ with λ = 10⁻⁴, a factor of about 15,000. A nearly singular A turns small residuals into large angle velocities. McArdle et al. faced the same issue: they define the inverse using only non-zero eigenvalues or use Tikhonov regularisation with λ chosen by an L-curve and kept between 10⁻⁴ and 10⁻², and report that too large a λ over-restricts the angles and led to non-ground states, while λ = 0 broke the steady fall of the energy. The 12-angle run gives −3.9019 at β = 4 with Δτ = 0.05 as well.",
        "Gomes et al. (arXiv 2102.01544, 2021) removed the fixed-circuit cap in a different way. Their adaptive version grows the ansatz along the path whenever the McLachlan distance, the mismatch between the ansatz direction and the true imaginary-time direction, exceeds a threshold. Their abstract reports compact circuits and chemical accuracy for H₄, H₂O and BeH₂, and circuit depth growing polynomially with system size for the spin models they tested.",
      ],
    },
    {
      heading: "How small the imaginary-time step must be",
      body: [
        "Both quantum forms split e^(−ΔτH) into a product over terms, and the terms do not commute. The run below applies the 11 exact factors e^(−Δτhₘ) in order and renormalises, which is what QITE with a whole-chain domain does. As β grows the state settles at the fixed point of the product, which is close to, but not equal to, the ground state, so the energy stops at a floor set by Δτ.",
      ],
      table: {
        caption: "First-order split imaginary-time evolution from |++++⟩: plateau energy against step size (this page’s simulation, 24 December 2026).",
        headers: ["Δτ", "Steps to β = 4", "E at β = 4", "E − E₀", "Infidelity at β = 4"],
        rows: [
          ["0.1", "40", "−3.88485", "0.01733", "5.9 × 10⁻³"],
          ["0.05", "80", "−3.89800", "0.00418", "1.4 × 10⁻³"],
          ["0.02", "200", "−3.90155", "0.00063", "2.1 × 10⁻⁴"],
          ["0.01", "400", "−3.90203", "0.00015", "4.6 × 10⁻⁵"],
        ],
      },
      after: [
        "Halving Δτ from 0.1 to 0.05 cuts the energy error by 4.15, and from 0.02 to 0.01 by 4.28; going from 0.05 to 0.02 cuts it by 6.67, against 2.5² = 6.25. The energy error therefore falls about as Δτ², even though the split itself is first order. That is expected: the state error is first order in Δτ, and the energy, being variational, is quadratic in a small state error. Motta et al. used a second-order (symmetric) split in their resource counts, and on hardware chose larger steps (0.2 for the one-qubit and 0.5 for the two-qubit runs) to keep circuits short, trading accuracy for depth.",
      ],
    },
    {
      heading: "One ancilla and a shrinking success probability",
      body: [
        "Probabilistic imaginary-time evolution does not fit a unitary to each step. Kosugi, Nishiya, Nishi and Matsushita (arXiv 2111.12471, 2021) build a circuit with one ancilla that applies, when the ancilla is measured as 0, an operator proportional to e^(−ΔτH); under a practical approximation the circuit uses forward and backward real-time evolution gates generated by H, so any real-time simulation method can be reused. Write the applied operator as m₀e^(−Δτ(H − E_s)), with a scale factor m₀ ≤ 1 and an energy shift E_s ≤ E₀ that keep its norm at most 1 (this page’s notation; Ejima et al. write the scale factor with a different symbol). The step succeeds with probability ⟨ψ|M²|ψ⟩, the probabilities of successive steps multiply, and after n steps reaching β = nΔτ the total success probability is m₀^(2n)⟨ψ₀|e^(−2β(H − E_s))|ψ₀⟩.",
        "The second factor depends only on β and E_s. With E_s = E₀ it falls towards γ² as β grows, because the ground component keeps weight 1 and everything else decays. Any shift below E₀ makes it fall exponentially in β. The first factor depends on the number of steps, which is why the step size and m₀ cannot be chosen independently.",
      ],
      table: {
        caption: "Success probability of probabilistic imaginary-time evolution from |++++⟩ on the four-qubit chain, without the m₀^(2n) factor (this page’s computation, 24 December 2026). The limit for E_s = E₀ is γ² = 0.00911.",
        headers: ["Shift E_s − E₀", "β = 1", "β = 2", "β = 4"],
        rows: [
          ["0", "9.98 × 10⁻³", "9.14 × 10⁻³", "9.11 × 10⁻³"],
          ["−1", "1.35 × 10⁻³", "1.67 × 10⁻⁴", "3.06 × 10⁻⁶"],
          ["−2", "1.83 × 10⁻⁴", "3.07 × 10⁻⁶", "1.03 × 10⁻⁹"],
        ],
      },
      after: [
        "The scale factor costs as much again. For m₀ = 0.9, m₀^(2n) is 0.122 after 10 steps and 2.2 × 10⁻⁴ after 40; for m₀ = 0.8 it is 0.0115 and 1.8 × 10⁻⁸. With E_s = E₀ and m₀ = 0.9, a 40-step run on this chain would keep about 9.1 × 10⁻³ × 2.2 × 10⁻⁴ ≈ 2 × 10⁻⁶ of its shots. The symmetrised Néel state of the earlier table would raise the β-dependent factor from about 0.009 to about 0.62. Ejima et al. (arXiv 2504.04958, 2025) give an approximate optimal scale for the ground state, so that the per-step loss is small once the state is near E₀; even so, their shot-based runs show the survivor count falling from 100,000 shots to under 3,000 after 50 steps for one Heisenberg-chain setting.",
      ],
    },
    {
      heading: "Hardware runs: devices, sizes and reported values",
      body: [
        "Every published run opened for this page uses four or fewer logical system qubits, and each paper compares against an exact answer computed classically. The table lists what each group reported, in their own numbers.",
      ],
      table: {
        caption: "Imaginary-time hardware runs, as reported by the authors (papers opened 24 December 2026).",
        headers: ["Paper (year)", "Device", "System and size", "Reported outcome"],
        rows: [
          ["Motta et al. (2019 preprint, Nature Physics 2020)", "Rigetti Aspen-1 and quantum virtual machine", "1-qubit field model H = (X + Z)/√2; 2-qubit antiferromagnetic transverse-field Ising model", "1 qubit converged close to the exact energy; 2 qubits showed a systematic shift, partly from cross-talk; Trotter steps 0.2 and 0.5, 100,000 samples"],
          ["Yeter-Aydeniz, Pooser, Siopsis (2019 preprint)", "IBM Johannesburg, Poughkeepsie, Rochester (20 and 53 qubits), Yorktown (5 qubits)", "Deuteron in 2 and 3 qubits; H₂ in 2 qubits", "QITE −1.762 ± 0.2 and −2.033 ± 0.1 MeV against exact −1.749 and −2.046; Lanczos with readout mitigation −1.728 ± 0.02 and −2.022 ± 0.02; 8,192 shots per run"],
          ["Sun et al. (2020 preprint)", "ibmq_bogota and ibmq_rome (5 qubits)", "2-site and 4-site transverse-field Ising chains (4-site J = 3, h = 1)", "2 sites: good agreement up to β = 2, mean absolute percentage error 1 to 4 %; 4 sites: reasonable agreement only for β ≤ 0.5 after recompilation"],
          ["Nishi et al. (2024 preprint)", "Quantinuum H1-1 (20 qubits)", "4-qubit model of a defect in aluminium nitride; 8 physical qubits with an Iceberg error-detecting code", "Classical fidelity 0.98 with error detection and 0.87 without; 71 % of shots discarded at up to 906 two-qubit gates"],
          ["Ejima et al. (2025 preprint)", "Quantinuum H1-1", "4-site periodic transverse-field Ising model, Δτ = 0.1, 13 steps, up to 17 qubits", "Up to 355 ZZPhase gates; mitigated energies closer to ideal than raw data except at step 11; raw signal fidelity estimated as 0.999^355 ≈ 0.7"],
        ],
      },
      after: [
        "These runs show that each ingredient works on a few qubits: the local fit, the Lanczos correction, symmetry-based post-selection and error detection. They do not show scaling. Sun et al. needed 12 CNOTs per D = 2 unitary and over 50 per D = 4 unitary before recompilation, and their four-site agreement ended near β = 0.5, well short of the β ≈ 2 that the worked example on this page needs. Nishi et al. kept 29 % of shots at their largest circuit, and Ejima et al. estimate that only about 70 % of their signal survived noise. None of the papers claims a result that a classical computer could not reproduce.",
      ],
    },
    {
      heading: "Measurement budgets and the classical yardstick",
      body: [
        "Motta et al. compared measurement totals for QITE and VQE on the same models in their resource table, counting a second-order split and D = 4. The counts below are theirs; the ratios are this page’s arithmetic. Restricting to strings with an odd number of Y factors cuts the QITE count to 0.469 of the full count in every row, and the advantage over VQE grows from 4 to 6 sites.",
      ],
      table: {
        caption: "Total measurement counts reported by Motta et al. (opened 24 December 2026); ratio computed for this page.",
        headers: ["Model", "Sites", "VQE", "QITE (odd-Y only)", "QITE ÷ VQE"],
        rows: [
          ["Heisenberg chain with field", "4", "25,600", "12,544 (5,880)", "0.49"],
          ["Heisenberg chain with field", "6", "403,200", "47,872 (22,440)", "0.12"],
          ["Antiferromagnetic transverse-field Ising", "4", "12,800", "12,544 (5,880)", "0.98"],
          ["Antiferromagnetic transverse-field Ising", "6", "69,360", "22,528 (10,560)", "0.32"],
        ],
      },
      after: [
        "The fault-tolerant alternative has a different kind of cost. Lin and Tong (arXiv 2002.12508, Quantum 2020) prepare the ground state with a block encoding of H and a polynomial filter, using O((α/(γΔ)) log(1/ε)) queries to the block encoding and O(1/γ) uses of the state-preparation circuit, with only a few extra qubits; they also prove lower bounds of order 1/γ and 1/Δ. Their paper states that the complexities of imaginary-time evolution, quantum Lanczos and quantum filter diagonalisation are “either quasi-polynomial or unknown”. As an illustration only, ignoring constants: for this page’s chain α = 6.8 and γ = 0.0955, so α/(γΔ) is 245.6 with the true gap and 44.2 with the gap inside the reflection-even sector, which is the relevant one when the start and target share that symmetry.",
        "On the classical side, imaginary-time evolution with matrix product states (covered in the Tensor Networks lesson) is strongest for one-dimensional chains with short correlation lengths, exactly the regime where QITE’s domain argument gives small domains. A quantum advantage for QITE would need states whose correlations are short enough for small domains but whose entanglement defeats classical tensor networks, and no paper opened for this page identifies such a family.",
      ],
    },
    {
      heading: "Open questions and how to read new QITE claims",
      body: [
        "The open problems are the ones the cost formulas point to. No proof bounds the error of inexact QITE when the domain is smaller than the correlation length. It is not known which physical models, if any, keep small domains sufficient while being hard for classical imaginary-time methods. The shot cost of tomography at each step and the depth growth of the circuit both need answers that scale, whether by recompilation, symmetry or adaptive circuits. For the probabilistic form, the trade between step count, scale factor and starting overlap decides whether the success probability stays usable at all.",
      ],
      bullets: [
        "Check the size: how many system qubits, and is the exact answer known classically? Every run to date is at four or fewer.",
        "Check the depth in β: did the run reach the β at which the exact projection converges, or stop early where noise was still small?",
        "Check the domain or the ansatz: a whole-system domain on four qubits is exponential tomography in disguise, and a fixed ansatz caps accuracy at its own floor.",
        "Check what was post-selected or discarded, and what fraction of shots survived.",
        "Treat “no optimiser” and “no ancilla” as descriptions of the circuit, not of total cost: count measurement settings, shots and classical solves per step.",
      ],
      after: [
        "For thermal states, compare QITE-based quantum METTS with the routes on the quantum Gibbs sampling and quantum Metropolis sampling pages; for preparing a good input state for phase estimation, the starting-state comparison above is the part that transfers most directly.",
      ],
    },
  ],
  refs: [
    { title: "Determining eigenstates and thermal states on a quantum computer using quantum imaginary time evolution", url: "https://arxiv.org/pdf/1901.07653", publisher: "arXiv (Motta, Sun, Tan, O’Rourke, Ye, Minnich, Brandão, Chan); Nature Physics 2020", note: "Opened 24 December 2026. Opened the abstract page (posted 23 January 2019, Nature Physics 16, 205–210) and the full text (version 3, February 2020): authors, the O(C)-width domain result and exp(O(C^d)) cost bound, the conjecture for fermions, the odd-Y string counts 1, 6, 28, quantum Lanczos and quantum METTS, the Rigetti Aspen-1 runs with Trotter steps 0.2 and 0.5 and 100,000 samples, the MAXCUT D = 2 oscillations, and the QITE-versus-VQE measurement table." },
    { title: "Variational ansatz-based quantum simulation of imaginary time evolution", url: "https://arxiv.org/pdf/1804.03023", publisher: "arXiv (McArdle, Jones, Endo, Li, Benjamin, Yuan); npj Quantum Information 5, 75 (2019)", note: "Opened 24 December 2026. Opened the abstract page (submitted 9 April 2018, journal reference) and the full text: the McLachlan equations for A and C, the measurement-cost comparison with gradient descent, the LiH test with 137 parameters and 181 terms, the 1,280-simulation comparison from random starts, and the regularisation discussion." },
    { title: "Near-optimal ground state preparation", url: "https://arxiv.org/pdf/2002.12508", publisher: "arXiv (Lin Lin, Yu Tong); Quantum, DOI 10.22331/q-2020-12-14-372", note: "Opened 24 December 2026. Read the full text: the O((α/(γΔ)) log(1/ε)) query cost and O(1/γ) state-preparation uses, the lower bounds of order 1/γ and 1/Δ, and the sentence that the complexities of imaginary-time evolution, quantum Lanczos and filter diagonalisation are quasi-polynomial or unknown." },
    { title: "Practical quantum computation of chemical and nuclear energy levels using quantum imaginary time evolution and Lanczos algorithms", url: "https://arxiv.org/pdf/1912.06226", publisher: "arXiv (Yeter-Aydeniz, Pooser, Siopsis)", note: "Opened 24 December 2026. Read the full text dated 16 December 2019: the IBM devices used (Johannesburg, Poughkeepsie, Rochester, Yorktown), the deuteron and H₂ qubit counts, the QITE and Lanczos energies against exact values, readout mitigation and 8,192 shots." },
    { title: "Quantum computation of finite-temperature static and dynamical properties of spin systems using quantum imaginary time evolution", url: "https://arxiv.org/pdf/2009.03542", publisher: "arXiv (Sun, Motta, Tazhigulov, Tan, Chan, Minnich)", note: "Opened 24 December 2026. Read the full text dated 9 September 2020: runs on ibmq_bogota and ibmq_rome, 12 CNOTs per D = 2 unitary and over 50 for D = 4, recompilation to three CNOT layers, agreement up to β = 2 on two sites and β ≤ 0.5 on four sites, and symmetry-based Pauli string reduction." },
    { title: "Probabilistic imaginary-time evolution by using forward and backward real-time evolution with a single ancilla", url: "https://arxiv.org/abs/2111.12471v2", publisher: "arXiv (Kosugi, Nishiya, Nishi, Matsushita)", note: "Opened 24 December 2026. Abstract page only: authors, submission date 24 November 2021, the single-ancilla scheme built from forward and backward real-time evolution, and its stated use for Gibbs states." },
    { title: "Adaptive variational quantum imaginary time evolution approach for ground state preparation", url: "https://arxiv.org/abs/2102.01544v2", publisher: "arXiv (Gomes, Mukherjee, Zhang, Iadecola, Wang, Ho, Orth, Yao)", note: "Opened 24 December 2026. Abstract page only: submission date 2 February 2021, the ansatz grown to keep the McLachlan distance under a threshold, the H₄, H₂O and BeH₂ tests, and polynomial depth scaling for spin models." },
    { title: "Encoded probabilistic imaginary-time evolution on a trapped-ion quantum computer for ground and excited states of spin qubits", url: "https://arxiv.org/pdf/2407.10555v1", publisher: "arXiv (Nishi, Takei, Kosugi, Mieda, Natsume, Aoyagi, Matsushita)", note: "Opened 24 December 2026. Read the full text dated 16 July 2024: the Quantinuum H1-1 runs, eight physical qubits with an Iceberg error-detecting code, classical fidelity 0.98 with and 0.87 without error detection, and the 71 % discard rate at up to 906 two-qubit gates." },
    { title: "Probabilistic imaginary-time evolution in state-vector-based and shot-based simulations and on quantum devices", url: "https://arxiv.org/pdf/2504.04958", publisher: "arXiv (Ejima, Seki, Fauseweh, Yunoki)", note: "Opened 24 December 2026. Read the full text dated 8 April 2025: the one-ancilla success-probability formula, the H1-1 run of a 4-site Ising model with 13 steps, up to 17 qubits and 355 ZZPhase gates, the 0.999^355 ≈ 0.7 fidelity estimate, and the shot-survival example." },
  ],
};
